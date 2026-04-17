const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false // Avoid "self-signed certificate" error
  }
});

const sendEmail = async ({ to, subject, html, attachments = [] }) => {
  const mailOptions = {
    from: `"Voxify" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
    attachments
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;
