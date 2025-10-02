const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files from dist directory
app.use(express.static('dist'));

// API endpoint for contact form
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;

    if (!resendApiKey || !toEmail) {
      console.log('Email service not configured, logging form submission:', { name, email, subject, message });
      return res.status(500).json({ error: 'Email service not configured' });
    }

    const { Resend } = require('resend');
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

    await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: toEmail,
      subject: emailSubject,
      reply_to: email,
      html,
    });

    console.log('Email sent successfully to:', toEmail);
    res.status(200).json({ ok: true });

  } catch (error) {
    console.error('Error handling contact form:', error);
    res.status(500).json({ error: 'Failed to process submission' });
  }
});

// Serve index.html for all other routes (SPA)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.get('/index.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
