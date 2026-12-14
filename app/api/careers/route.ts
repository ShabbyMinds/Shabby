import { NextResponse } from "next/server"
import { Binary, ObjectId, type Db } from "mongodb"
import { z } from "zod"
import { getDb } from "@/lib/mongodb"
import { roleBySlug } from "@/lib/careers"
import { careersFrom, mailConfigured, sendMail } from "@/lib/mail"
import { applicationConfirmation } from "@/lib/career-email"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

/** Resumes are stored in MongoDB. 2 MB keeps us far below Vercel's 4.5 MB request limit and the free tier's 512 MB. */
const MAX_RESUME_BYTES = 2 * 1024 * 1024

const optionalUrl = z
  .string()
  .trim()
  .max(500)
  .optional()
  .transform((v) => (v ? v : undefined))
  .refine((v) => !v || /^https?:\/\/\S+$/i.test(v), "Enter a full link starting with https://")

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined))

const schema = z.object({
  role: z.string().refine((s) => !!roleBySlug(s), "Choose a role"),
  name: z.string().trim().min(2, "Enter your name").max(120),
  email: z.string().trim().toLowerCase().email("Enter a valid email").max(200),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(25).regex(/^[+\d][\d\s()-]+$/, "Enter a valid phone number"),
  location: optionalText(120),
  experience: optionalText(60),
  linkedin: optionalUrl,
  portfolio: optionalUrl,
  resume: optionalUrl,
  availability: optionalText(120),
  message: optionalText(3000),
  // Honeypot: real people never see or fill this field
  company_website: z.string().max(0).optional(),
})

/** Identify the file from its first bytes, not from its name or the browser's claim. */
function resumeKind(buf: Buffer): { ext: string; mime: string } | null {
  if (buf.subarray(0, 5).toString("latin1") === "%PDF-") return { ext: "pdf", mime: "application/pdf" }
  if (buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04)
    return { ext: "docx", mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" }
  if (buf.subarray(0, 8).equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1])))
    return { ext: "doc", mime: "application/msword" }
  return null
}

/** A random 6-digit starting point, so the first reference isn't SM-000001. */
const randomStart = () => 100000 + Math.floor(Math.random() * 400000)

/**
 * Next application reference: one counter document in "counters" whose seq goes up by 1 per
 * application ($inc is atomic, so two people applying at once never get the same number).
 * The first application creates the counter at a random 6-digit number.
 */
async function nextRef(db: Db): Promise<string> {
  const counters = db.collection<{ _id: string; seq: number }>("counters")
  for (let attempt = 0; attempt < 3; attempt++) {
    const doc = await counters.findOneAndUpdate({ _id: "career_ref" }, { $inc: { seq: 1 } }, { returnDocument: "after" })
    if (doc) return `SM-${doc.seq}`
    try {
      const seq = randomStart()
      await counters.insertOne({ _id: "career_ref", seq })
      return `SM-${seq}`
    } catch (err) {
      // Another request created the counter at the same moment: loop and increment it
      if ((err as { code?: number }).code !== 11000) throw err
    }
  }
  throw new Error("could not allocate an application reference")
}

const fail = (status: number, error: string, fieldErrors?: Record<string, string[] | undefined>) =>
  NextResponse.json({ ok: false, error, fieldErrors }, { status })

export async function POST(req: Request) {
  let form: FormData
  try {
    form = await req.formData()
  } catch {
    return fail(400, "Invalid request")
  }

  const fields: Record<string, string> = {}
  form.forEach((v, k) => {
    if (typeof v === "string") fields[k] = v
  })

  const parsed = schema.safeParse(fields)
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors
    // A filled honeypot means a bot: pretend it worked and store nothing
    if (fieldErrors.company_website) return NextResponse.json({ ok: true, ref: `SM-${randomStart()}` }, { status: 201 })
    return fail(422, "Please check the form", fieldErrors)
  }

  // Resume: an uploaded file, a link, or both
  const file = form.get("resumeFile")
  let resumeFile: { buf: Buffer; name: string; ext: string; mime: string } | null = null
  if (file && typeof file !== "string" && file.size > 0) {
    if (file.size > MAX_RESUME_BYTES) return fail(422, "Please check the form", { resumeFile: ["Resume must be 2 MB or smaller"] })
    const buf = Buffer.from(await file.arrayBuffer())
    const kind = resumeKind(buf)
    if (!kind) return fail(422, "Please check the form", { resumeFile: ["Upload a PDF or Word file (.pdf, .doc, .docx)"] })
    const name = (file.name || `resume.${kind.ext}`).replace(/[^\w.\- ]+/g, "_").slice(0, 120)
    resumeFile = { buf, name, ...kind }
  }
  if (!resumeFile && !parsed.data.resume) {
    return fail(422, "Please check the form", { resumeFile: ["Upload your resume or paste a link to it"] })
  }

  const { company_website: _hp, ...data } = parsed.data
  const role = roleBySlug(data.role)!
  const _id = new ObjectId()
  let ref = ""

  try {
    const db = await getDb()
    ref = await nextRef(db)
    let resumeFileId: ObjectId | undefined
    if (resumeFile) {
      const r = await db.collection("career_resumes").insertOne({
        applicationId: _id,
        filename: resumeFile.name,
        contentType: resumeFile.mime,
        size: resumeFile.buf.length,
        data: new Binary(resumeFile.buf),
        createdAt: new Date(),
      })
      resumeFileId = r.insertedId
    }
    await db.collection("career_applications").insertOne({
      _id,
      ref,
      ...data,
      roleTitle: role.title,
      roleType: role.type,
      ...(resumeFileId && {
        resumeFile: {
          id: resumeFileId,
          filename: resumeFile!.name,
          size: resumeFile!.buf.length,
          // Opens with the CAREERS_ADMIN_PASSWORD (browser asks for it)
          downloadPath: `/api/careers/resume/${resumeFileId.toHexString()}`,
        },
      }),
      status: "new",
      createdAt: new Date(),
      userAgent: req.headers.get("user-agent")?.slice(0, 300) ?? null,
    })
  } catch (err) {
    console.error("careers: could not save application", err instanceof Error ? err.message : err)
    return fail(500, "We couldn't submit your application right now. Please try again, or email career@shabbyminds.com.")
  }

  // Confirmation email. The application is already saved, so a mail failure must not fail the request.
  let emailed = false
  if (mailConfigured()) {
    try {
      const msg = applicationConfirmation({ name: data.name, ref, role, replyTo: careersFrom() })
      await sendMail({ to: data.email, displayName: "ShabbyMinds Careers", ...msg })
      emailed = true
      await (await getDb()).collection("career_applications").updateOne({ _id }, { $set: { confirmationSentAt: new Date() } })
    } catch (err) {
      console.error("careers: confirmation email failed", ref, err instanceof Error ? err.message : err)
    }
  }

  return NextResponse.json({ ok: true, ref, role: role.title, emailed }, { status: 201 })
}
