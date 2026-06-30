import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parsers
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API Route: Handle Contact Form submissions
  app.post("/api/contact", (req, res) => {
    try {
      const { name, email, phone, message } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ 
          success: false, 
          message: "Name, email, and message are required." 
        });
      }

      const submission = {
        id: Date.now().toString(),
        name,
        email,
        phone: phone || "Not provided",
        message,
        timestamp: new Date().toISOString()
      };

      const contactsFilePath = path.join(process.cwd(), "contacts.json");
      let currentContacts = [];

      if (fs.existsSync(contactsFilePath)) {
        try {
          const fileData = fs.readFileSync(contactsFilePath, "utf8");
          currentContacts = JSON.parse(fileData);
        } catch (readErr) {
          console.error("Error reading contacts file, resetting...", readErr);
        }
      }

      currentContacts.push(submission);
      fs.writeFileSync(contactsFilePath, JSON.stringify(currentContacts, null, 2), "utf8");

      console.log(`New contact submission from ${name}:`, submission);

      return res.status(201).json({
        success: true,
        message: "Your message has been successfully recorded! Naresh will contact you shortly.",
        submissionId: submission.id
      });
    } catch (err) {
      console.error("Server contact submission error:", err);
      return res.status(500).json({
        success: false,
        message: "An internal server error occurred while processing your message."
      });
    }
  });

  // Serve static assets from /public or /assets if needed
  // Note: Vite middleware handles public folder in dev, and static in prod serves 'dist'
  
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
