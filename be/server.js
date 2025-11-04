// backend/server.js
import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// POST endpoint to send email
app.post("/send-email", async (req, res) => {
  try {
    const currentDate = new Date()
    const formattedCurrentDate = new Intl.DateTimeFormat("en-AU").format(currentDate);
    const transporter = nodemailer.createTransport({
      service: "yahoo",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // App Password, not your Yahoo login password!
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: "tan.kantot@yahoo.com",
      subject: "Timesheet Submission",
      text: `Hi, Please find attached my timesheet for the week ending ${formattedCurrentDate}`,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: "Email sent successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to send email!" });
  }
});

const PORT = 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
