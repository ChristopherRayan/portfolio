import nodemailer from 'nodemailer';

const escapeHtml = (text: string) => text.replace(/[&<>\"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#39;' })[char] || char);

// Email configuration from environment variables
const GMAIL_EMAIL = process.env.GMAIL_EMAIL;
const GMAIL_APP_PASSWORD = process.env.GMAIL_APP_PASSWORD;

/**
 * Professional email transporter using Gmail SMTP
 */
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: GMAIL_EMAIL,
    pass: GMAIL_APP_PASSWORD,
  },
});

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

/**
 * Core utility to send an email
 */
export async function sendEmail({ to, subject, html, replyTo }: EmailOptions) {
  if (!GMAIL_EMAIL || !GMAIL_APP_PASSWORD) {
    console.error('Email credentials not configured');
    return { success: false, error: 'Email configuration missing' };
  }

  try {
    const info = await transporter.sendMail({
      from: `"CRK Portfolio" <${GMAIL_EMAIL}>`,
      to,
      subject,
      html,
      replyTo,
    });
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Failed to send email:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Email failed' };
  }
}

/**
 * Email a contact form message to the site owner
 */
export async function sendContactNotification(contactData: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  if (!GMAIL_EMAIL) {
    console.error('Gmail email not configured');
    return { success: false, error: 'Email not configured' };
  }

  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
      <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">New Contact Form Submission</h2>
      
      <div style="margin: 20px 0;">
        <p style="margin: 10px 0;"><strong>From:</strong> ${escapeHtml(contactData.name)}</p>
        <p style="margin: 10px 0;"><strong>Email:</strong> ${escapeHtml(contactData.email)}</p>
        <p style="margin: 10px 0;"><strong>Subject:</strong> ${escapeHtml(contactData.subject)}</p>
      </div>
      
      <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0;">
        <p style="margin: 0; color: #333; line-height: 1.6;"><strong>Message:</strong></p>
        <p style="margin: 10px 0 0 0; color: #666; line-height: 1.6;">${escapeHtml(contactData.message)}</p>
      </div>
      
      <hr style="border: none; border-top: 1px solid #eee; margin-top: 30px;">
      <p style="color: #999; font-size: 12px; margin-top: 20px;">
        This email was sent from the CRK Portfolio contact form at ${new Date().toLocaleString()}
      </p>
    </div>
  `;

  return sendEmail({
    to: GMAIL_EMAIL,
    subject: `Portfolio Contact: ${contactData.subject}`,
    html,
    replyTo: contactData.email,
  });
}

