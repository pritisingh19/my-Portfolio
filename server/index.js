import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import mongoose from "mongoose";
import Message from "./models/Message.js"; // Import the model

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/portfolio")
  .then(() => console.log("✅ Local MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Root route
app.get("/", (req, res) => {
  res.send("Backend running successfully!");
});

// ✅ Contact route
app.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;
  console.log("Incoming contact:", { name, email, message });

  try {
    // Save recruiter message to MongoDB
    const newMessage = new Message({ name, email, message });
    await newMessage.save();
    console.log("Message saved to MongoDB");

    // Send email via Nodemailer
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        type: "OAuth2",
        user: process.env.GMAIL_USER,
        clientId: process.env.GMAIL_CLIENT_ID,
        clientSecret: process.env.GMAIL_CLIENT_SECRET,
        refreshToken: process.env.GMAIL_REFRESH_TOKEN,
      },
    });

    const info = await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER,
      subject: `Portfolio Contact from ${name}`,
      text: `Email: ${email}\n\nMessage:\n${message}`,
    });

    console.log("Email sent:", info.messageId);

    // ✅ Send plain text so frontend doesn’t break
    res.status(200).send("Message sent successfully and saved to database");
  } catch (err) {
    console.error("Error in /contact route:", err);
    res.status(500).send("Error sending message");
  }
});

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
