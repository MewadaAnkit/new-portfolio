import { Resend } from 'resend';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: Request): Promise<Response> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: 'Email service is not configured. Missing RESEND_API_KEY.' },
      { status: 500 }
    );
  }

  let body: { name?: string; email?: string; subject?: string; message?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const name = (body.name || '').trim();
  const email = (body.email || '').trim();
  const subject = (body.subject || '').trim();
  const message = (body.message || '').trim();

  if (!name || !email || !message) {
    return Response.json(
      { error: 'Name, email, and message are required.' },
      { status: 400 }
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return Response.json(
      { error: 'Please provide a valid email address.' },
      { status: 400 }
    );
  }

  if (name.length > 120 || subject.length > 200 || message.length > 5000) {
    return Response.json(
      { error: 'One or more fields exceed the allowed length.' },
      { status: 400 }
    );
  }

  const resend = new Resend(apiKey);
  const toEmail = process.env.CONTACT_TO_EMAIL || 'ankitmewada1402@gmail.com';
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';
  const mailSubject = subject
    ? `Portfolio Inquiry: ${subject}`
    : `New Portfolio Inquiry from ${name}`;

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject || 'General Inquiry');
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br/>');

  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: mailSubject,
      text: `Name: ${name}\nEmail: ${email}\nInquiry Type: ${subject || 'General Inquiry'}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto; background: #0f172a; color: #f8fafc; border-radius: 12px; overflow: hidden; border: 1px solid #1e293b;">
          <div style="padding: 20px 24px; background: linear-gradient(90deg, #06b6d4, #a855f7);">
            <h2 style="margin: 0; color: #020617; font-size: 20px;">New Portfolio Inquiry</h2>
          </div>
          <div style="padding: 24px;">
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
              <tr>
                <td style="padding: 8px 0; color: #94a3b8; font-size: 13px; width: 120px;"><strong>Name</strong></td>
                <td style="padding: 8px 0; color: #f8fafc; font-size: 14px;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #94a3b8; font-size: 13px;"><strong>Email</strong></td>
                <td style="padding: 8px 0; font-size: 14px;"><a href="mailto:${safeEmail}" style="color: #22d3ee; text-decoration: none;">${safeEmail}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #94a3b8; font-size: 13px;"><strong>Inquiry Type</strong></td>
                <td style="padding: 8px 0; color: #f8fafc; font-size: 14px;">${safeSubject}</td>
              </tr>
            </table>
            <div style="background: #020617; border: 1px solid #1e293b; border-radius: 8px; padding: 16px;">
              <div style="color: #94a3b8; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 8px;">Message</div>
              <div style="color: #e2e8f0; font-size: 14px; line-height: 1.6;">${safeMessage}</div>
            </div>
            <p style="margin-top: 20px; font-size: 12px; color: #64748b;">
              Hit <strong>Reply</strong> in Gmail to respond directly to ${safeName} (${safeEmail}).
            </p>
          </div>
        </div>
      `,
    });

    if (error) {
      return Response.json(
        { error: error.message || 'Failed to send email.' },
        { status: 500 }
      );
    }

    return Response.json({ ok: true, id: data?.id }, { status: 200 });
  } catch (err) {
    console.error('Resend send error:', err);
    return Response.json(
      { error: 'Unexpected error while sending email.' },
      { status: 500 }
    );
  }
}
