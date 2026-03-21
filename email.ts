import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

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