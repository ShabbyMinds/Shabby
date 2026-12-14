import type { Role } from "@/lib/careers"

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;")

const SITE = "https://shabbyminds.com"

/** The confirmation an applicant receives after a successful application. */
export function applicationConfirmation(opts: { name: string; ref: string; role: Role; replyTo: string }) {
  const first = opts.name.trim().split(/\s+/)[0] || "there"
  const { ref, role, replyTo } = opts
  const subject = `We've received your application – ${role.title} (${ref})`

  const text = [
    `Hi ${first},`,
    ``,
    `Thanks for applying to ShabbyMinds. Your application for ${role.title} has reached us.`,
    ``,
    `Reference: ${ref}`,
    `Role: ${role.title} (${role.type === "internship" ? "Internship" : "Full-time"}, ${role.location})`,
    ``,
    `What happens next`,
    `1. Our team reads every application. We reply within a week.`,
    `2. If your profile is a good fit, we'll email you to set up a conversation.`,
    ``,
    `Have a question or want to add something? Just reply to this email and quote ${ref}.`,
    ``,
    `Good luck,`,
    `The ShabbyMinds team`,
    `${SITE}/careers`,
  ].join("\n")

  const steps = [
    "Our team reads every application. We reply within a week.",
    "If your profile is a good fit, we'll email you to set up a conversation.",
  ]

  const html = `<!doctype html>
<html><body style="margin:0;padding:0;background:#fbfaf7;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fbfaf7;padding:32px 16px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#121212;">
  <tr><td style="padding:0 8px 24px;font-size:20px;font-weight:600;letter-spacing:-0.02em;">ShabbyMinds</td></tr>
  <tr><td style="background:#ffffff;border-radius:20px;padding:36px 32px;border:1px solid #ececec;">
    <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#8a8a8a;">Application received</p>
    <h1 style="margin:0 0 20px;font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:32px;line-height:1.15;letter-spacing:-0.02em;">Thanks, ${esc(first)}. <em style="color:#d62b2b;">You're in.</em></h1>
    <p style="margin:0 0 24px;font-size:16px;line-height:1.6;color:#3a3a3a;">Your application for <strong style="color:#121212;">${esc(role.title)}</strong> has reached us. Keep this email: your reference number helps us find your application quickly.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f3ef;border-radius:14px;font-size:14px;">
      <tr><td style="padding:14px 18px;color:#8a8a8a;">Reference</td><td align="right" style="padding:14px 18px;font-weight:600;letter-spacing:0.04em;">${esc(ref)}</td></tr>
      <tr><td style="padding:0 18px 14px;color:#8a8a8a;">Role</td><td align="right" style="padding:0 18px 14px;">${esc(role.title)}</td></tr>
      <tr><td style="padding:0 18px 14px;color:#8a8a8a;">Type</td><td align="right" style="padding:0 18px 14px;">${role.type === "internship" ? "Internship" : "Full-time"} · ${esc(role.location)}</td></tr>
    </table>
    <p style="margin:28px 0 12px;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#8a8a8a;">What happens next</p>
    ${steps
      .map(
        (s, i) =>
          `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 10px;"><tr><td valign="top" style="width:28px;"><div style="width:22px;height:22px;border-radius:11px;background:#121212;color:#fbfaf7;font-size:12px;line-height:22px;text-align:center;">${i + 1}</div></td><td style="padding-left:10px;font-size:15px;line-height:1.5;color:#3a3a3a;">${s}</td></tr></table>`,
      )
      .join("")}
    <p style="margin:24px 0 0;font-size:15px;line-height:1.6;color:#3a3a3a;">Questions, or something to add? Just reply to this email and quote <strong>${esc(ref)}</strong>.</p>
  </td></tr>
  <tr><td style="padding:24px 8px 0;font-size:13px;line-height:1.6;color:#8a8a8a;">
    Good luck,<br>The ShabbyMinds team<br>
    <a href="${SITE}/careers" style="color:#121212;">shabbyminds.com/careers</a> · <a href="mailto:${esc(replyTo)}" style="color:#121212;">${esc(replyTo)}</a>
  </td></tr>
</table>
</td></tr></table>
</body></html>`

  return { subject, text, html }
}
