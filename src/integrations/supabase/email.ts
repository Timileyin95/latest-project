import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587', 10),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendOtpEmail(to: string, otp: string) {
  const mailOptions = {
    from: `"ExcelTutors Admin" <${process.env.EMAIL_USER}>`,
    to: to,
    subject: 'Your Admin Login OTP Code',
    html: `
      <h2>Admin Panel Login Attempt</h2>
      <p>Your One-Time Password (OTP) is:</p>
      <h3 style="font-size: 24px; letter-spacing: 2px;"><b>${otp}</b></h3>
      <p>This code will expire in 10 minutes. If you did not request this, please secure your account.</p>
    `,
  };

  await transporter.sendMail(mailOptions);
}

export async function sendPasswordResetEmail(to: string, otp: string) {
  const mailOptions = {
    from: `"ExcelTutors Admin" <${process.env.EMAIL_USER}>`,
    to: to,
    subject: 'Password Reset Request',
    html: `
      <h2>Password Reset Request</h2>
      <p>You requested to reset your password. Use the code below to proceed:</p>
      <h3 style="font-size: 24px; letter-spacing: 2px;"><b>${otp}</b></h3>
      <p>If you did not request this, please ignore this email.</p>
    `,
  };

  await transporter.sendMail(mailOptions);
}

export async function sendMeetingStatusEmail(to: string, topic: string, status: string, link: string = '', date: string = '') {
  const subject = `Meeting Request ${status === 'approved' ? 'Approved' : 'Update'}: ${topic}`;
  let html = `<h2>Meeting Update</h2><p>Your meeting request for <b>${topic}</b> has been <b style="text-transform: uppercase;">${status}</b>.</p>`;
  
  if (status === 'approved' && link) {
    html += `<p>You can join the meeting using the link below:</p>`;
    html += `<p><a href="${link}" style="display:inline-block;background:#2563eb;color:#fff;padding:10px 20px;text-decoration:none;border-radius:5px;">Join Meeting</a></p>`;
    html += `<p>Or copy this link: ${link}</p>`;
  } else if (status === 'rejected') {
    html += `<p>Unfortunately, we could not schedule this meeting at this time. Please try requesting another slot.</p>`;
  } else if (status === 'rescheduled' && date) {
    html += `<p>The admin has proposed a new time for this meeting: <b>${new Date(date).toLocaleString()}</b>.</p>`;
    html += `<p>Please log in to your dashboard to confirm or request another change.</p>`;
  }
  
  const mailOptions = {
    from: `"ExcelTutors Admin" <${process.env.EMAIL_USER}>`,
    to: to,
    subject: subject,
    html: html,
  };

  await transporter.sendMail(mailOptions);
}