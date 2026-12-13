import { timingSafeEqual } from "crypto"
import { ObjectId } from "mongodb"
import { getDb } from "@/lib/mongodb"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

/**
 * Download an applicant's resume. Protected by HTTP Basic auth: the browser asks for a
 * username (anything) and the password set in CAREERS_ADMIN_PASSWORD. Without that variable
 * the route is closed to everyone.
 */
function authorized(req: Request) {
  const expected = process.env.CAREERS_ADMIN_PASSWORD
  if (!expected) return false
  const header = req.headers.get("authorization") || ""
  if (!header.startsWith("Basic ")) return false
  const decoded = Buffer.from(header.slice(6), "base64").toString("utf8")
  const given = Buffer.from(decoded.slice(decoded.indexOf(":") + 1))
  const want = Buffer.from(expected)
  return given.length === want.length && timingSafeEqual(given, want)
}

export async function GET(req: Request, { params }: { params: { id: string } }) {
  if (!authorized(req)) {
    return new Response("Sign in to download resumes", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="ShabbyMinds careers", charset="UTF-8"' },
    })
  }
  if (!ObjectId.isValid(params.id)) return new Response("Not found", { status: 404 })

  const db = await getDb()
  const doc = await db.collection("career_resumes").findOne({ _id: new ObjectId(params.id) })
  if (!doc) return new Response("Not found", { status: 404 })

  const bytes = Buffer.from(doc.data.buffer)
  const filename = String(doc.filename || "resume").replace(/["\\\r\n]/g, "_")
  return new Response(bytes, {
    headers: {
      "Content-Type": String(doc.contentType || "application/octet-stream"),
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Content-Length": String(bytes.length),
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  })
}
