import { NextResponse } from "next/server"
import { Binary, ObjectId } from "mongodb"
import { z } from "zod"
import { getDb } from "@/lib/mongodb"
import { roleBySlug } from "@/lib/careers"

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
    if (fieldErrors.company_website) return NextResponse.json({ ok: true, ref: "SM-000000" }, { status: 201 })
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
  const ref = `SM-${_id.toHexString().slice(-6).toUpperCase()}`

  try {
    const db = await getDb()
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

  return NextResponse.json({ ok: true, ref, role: role.title }, { status: 201 })
}
