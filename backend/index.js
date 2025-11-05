import express from "express";
import cors from "cors";
import "dotenv/config.js";
import nodemailer from "nodemailer";
import { getEmailTemplate } from "./emailTemplates.js";



const app = express();
app.use(cors());
app.use(express.json());

// POST route to send email
app.post("/send-email", async (req, res) => {
  const { name, email, position, status } = req.body;

  console.log(name,email,position,status);
  console.log(process.env.EMAIL_PASS);
  
  

  if (!name || !email || !position || !status) {
    return res.status(400).json({ success: false, message: "All fields are required." });
  }

  const template = getEmailTemplate(status, name, position);

  try {
    // Configure Nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Send email
    await transporter.sendMail({
      from: `"HR Team" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Regarding your application for ${position}`,
      text: template,
    });

    res.json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error("Email Error:", error);
    res.status(500).json({ success: false, message: "Failed to send email." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
