import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const TO_EMAIL = "dhiwagar@vithanaconsulting.com";
const FROM_EMAIL = "Vithana Website <onboarding@resend.dev>"; // change after domain verification in Resend

export async function POST(req: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Email service not configured. Please contact us directly at " + TO_EMAIL }, { status: 503 });
  }

  const resend = new Resend(apiKey);

  try {
    const { name, email, company, service, message } = await req.json();

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
    }

    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      replyTo: email,
      subject: `New enquiry from ${name}${company ? ` (${company})` : ""} — Vithana Website`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#1a1a2e">
          <div style="background:#f59e0b;padding:24px 32px;border-radius:12px 12px 0 0">
            <h1 style="margin:0;color:#fff;font-size:20px;font-weight:700">New Enquiry — Vithana Consulting</h1>
          </div>
          <div style="background:#f8f9ff;padding:32px;border-radius:0 0 12px 12px;border:1px solid #e2e8f0">
            <table style="width:100%;border-collapse:collapse">
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #e2e8f0;color:#64748b;font-size:13px;width:120px">Name</td>
                <td style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-weight:600">${name}</td>
              </tr>
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #e2e8f0;color:#64748b;font-size:13px">Email</td>
                <td style="padding:10px 0;border-bottom:1px solid #e2e8f0"><a href="mailto:${email}" style="color:#f59e0b">${email}</a></td>
              </tr>
              ${company ? `<tr>
                <td style="padding:10px 0;border-bottom:1px solid #e2e8f0;color:#64748b;font-size:13px">Company</td>
                <td style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-weight:600">${company}</td>
              </tr>` : ""}
              ${service ? `<tr>
                <td style="padding:10px 0;border-bottom:1px solid #e2e8f0;color:#64748b;font-size:13px">Service</td>
                <td style="padding:10px 0;border-bottom:1px solid #e2e8f0">${service}</td>
              </tr>` : ""}
              ${message ? `<tr>
                <td style="padding:10px 0;color:#64748b;font-size:13px;vertical-align:top">Message</td>
                <td style="padding:10px 0;line-height:1.6">${message.replace(/\n/g, "<br>")}</td>
              </tr>` : ""}
            </table>
            <div style="margin-top:24px;padding:16px;background:#fff3cd;border-radius:8px;border:1px solid #f59e0b22">
              <p style="margin:0;font-size:13px;color:#92400e">
                Reply directly to this email to respond to <strong>${name}</strong> at <strong>${email}</strong>.
              </p>
            </div>
          </div>
          <p style="text-align:center;color:#94a3b8;font-size:12px;margin-top:16px">
            Sent from vithanaconsulting.com contact form
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Failed to send email. Please try again." }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Server error. Please try again." }, { status: 500 });
  }
}
