import { Resend } from 'resend';

type RequestBody = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
};

export default async function handler(req: any, res: any) {
  // Basic CORS support for local dev when calling from a different origin
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, subject, message } = (req.body || {}) as RequestBody;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (!resendApiKey || !toEmail) {
    return res.status(500).json({ error: 'Email service not configured' });
  }

  const resend = new Resend(resendApiKey);

  const emailSubject = `[Portfolio] ${subject?.trim() ? subject.trim() : 'New message'} from ${name}`;
  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;">
      <h2>New Portfolio Message</h2>
      <p><strong>From:</strong> ${name} &lt;${email}&gt;</p>
      <p><strong>Subject:</strong> ${subject || '(none)'}
      <hr/>
      <p style="white-space:pre-wrap;">${(message || '').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
    </div>
  `;

  try {
    await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: toEmail,
      subject: emailSubject,
      reply_to: email,
      html,
    });

    return res.status(200).json({ ok: true });
  } catch (error: any) {
    return res.status(500).json({ error: 'Failed to send email', details: error?.message || String(error) });
  }
}


