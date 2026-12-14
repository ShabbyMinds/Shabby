/**
 * Sends email through the Hostinger Mail API (https://api.mail.hostinger.com), from a mailbox on
 * our Hostinger Email plan. Server-only.
 *
 * Environment:
 *   HOSTINGER_MAIL_API_TOKEN  required. Created under Agentic Mail → API access in hPanel.
 *   HOSTINGER_MAIL_MAILBOX_ID optional. The mailbox's resource ID ("AC…"). When unset, it is looked
 *                             up once from /api/v1/me using CAREERS_MAIL_FROM.
 *   CAREERS_MAIL_FROM         optional. Sending address, default career@shabbyminds.com.
 */

const API = "https://api.mail.hostinger.com/api/v1"
const TIMEOUT_MS = 8000

export const careersFrom = () => (process.env.CAREERS_MAIL_FROM || "career@shabbyminds.com").toLowerCase()

let mailboxIdPromise: Promise<string> | null = null

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const token = process.env.HOSTINGER_MAIL_API_TOKEN
  if (!token) throw new Error("HOSTINGER_MAIL_API_TOKEN is not set")
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", Accept: "application/json" },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  })
  const body = await res.text()
  if (!res.ok) {
    let code = ""
    try {
      code = JSON.parse(body)?.code ?? ""
    } catch {}
    throw new Error(`Hostinger Mail API ${res.status}${code ? ` ${code}` : ""}`)
  }
  return (body ? JSON.parse(body) : {}) as T
}

function mailboxId(): Promise<string> {
  const fixed = process.env.HOSTINGER_MAIL_MAILBOX_ID
  if (fixed) return Promise.resolve(fixed)
  mailboxIdPromise ??= call<{ data: { mailboxes: { resourceId: string; address: string }[] } }>("/me")
    .then(({ data }) => {
      const from = careersFrom()
      const box = data.mailboxes.find((m) => m.address.toLowerCase() === from) ?? (data.mailboxes.length === 1 ? data.mailboxes[0] : undefined)
      if (!box) throw new Error(`token cannot send from ${from}`)
      return box.resourceId
    })
    .catch((err) => {
      mailboxIdPromise = null // try again on the next request
      throw err
    })
  return mailboxIdPromise
}

export type Mail = { to: string; subject: string; text: string; html?: string; displayName?: string }

export async function sendMail(mail: Mail): Promise<void> {
  const id = await mailboxId()
  await call(`/mailboxes/${encodeURIComponent(id)}/send`, {
    method: "POST",
    body: JSON.stringify({
      to: [mail.to],
      subject: mail.subject,
      text: mail.text,
      ...(mail.html && { html: mail.html }),
      ...(mail.displayName && { displayName: mail.displayName }),
    }),
  })
}

export const mailConfigured = () => !!process.env.HOSTINGER_MAIL_API_TOKEN
