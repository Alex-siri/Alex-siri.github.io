const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors()); // Allow frontend to communicate with backend
app.use(express.json()); // Parse incoming JSON payloads

// Email Transporter Config
// NOTE: For Gmail, you will likely need an "App Password" to allow Node to successfully send emails.
const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
        user: 'alulamuzey@gmail.com', // Your Gmail address
        pass: 'oahwrvrqgdwloggq' // Your generated App Password (spaces removed)
    }
});

// Basic GET Route for testing/health check
app.get('/', (req, res) => {
    res.status(200).json({ 
        success: true, 
        message: 'Backend server is up and running!' 
    });
});

// POST Route for Contact Form
app.post('/contact', async (req, res) => {
    // Extract data from the request body
    const { name, email, message } = req.body;

    // Validate the incoming data (basic defense)
    if (!name || !email || !message) {
        return res.status(400).json({ success: false, message: 'All fields are required.' });
    }

    // Log the data in the console 
    console.log('\n--- New Contact Form Submission ---');
    console.log(`Name:    ${name}`);
    console.log(`Email:   ${email}`);
    console.log(`Message: ${message}`);
    console.log('-----------------------------------\n');

    try {
        // Send email to yourself
        const mailOptions = {
            from: 'alulamuzey@gmail.com',
            to: 'alulamuzey@gmail.com',
            subject: `Portfolio Contact Form: New message from ${name}`,
            text: `You have received a new message from your portfolio website.\n\nName: ${name}\nEmail: ${email}\nMessage:\n${message}`,
            replyTo: email // Allows you to hit "Reply" directly to the person who sent the message
        };

        await transporter.sendMail(mailOptions);

        // Send a JSON success response back to the frontend
        res.status(200).json({ 
            success: true, 
            message: 'Message received and email sent successfully!' 
        });
    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ success: false, message: 'Failed to send email. Check configuration.' });
    }
});

// AI Chatbot Route
// Initialize the AI with your API key from .env (or put it directly here for testing)
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || 'YOUR_API_KEY_HERE' });

app.post('/chat', async (req, res) => {
    try {
        const userMessage = req.body.message;
        
        // System prompt telling the AI how to act
        const systemInstruction = `You are a helpful AI assistant on the portfolio website of Alula Muzey, a Full Stack Developer. 
        Alula's skills include HTML, CSS, JavaScript, React, Next.js, Node.js, and Python. 
        Projects include Tenaye-info, Alex Gym, and Python Mini Projects. 
        Contact: alulamuzey@gmail.com. 
        Answer concisely and politely. Do not make up information that is not provided here.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: userMessage,
            config: { systemInstruction: systemInstruction }
        });

        res.json({ reply: response.text });
    } catch (error) {
        console.error('Error generating AI response:', error);
        res.status(500).json({ error: 'Failed to communicate with AI' });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`✅ Backend server is running at http://localhost:${PORT}`);
});
