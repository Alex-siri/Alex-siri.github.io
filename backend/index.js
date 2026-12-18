const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
const allowedOrigins = (
    process.env.FRONTEND_ORIGINS ||
    'http://localhost:5173,http://127.0.0.1:5173,https://alula-muzey.me,https://www.alula-muzey.me'
).split(',').map((origin) => origin.trim()).filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        return callback(new Error('Origin is not allowed by CORS.'));
    }
}));
app.use(express.json()); // Parse incoming JSON payloads

// Email Transporter Config
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 465),
    secure: process.env.SMTP_SECURE
        ? process.env.SMTP_SECURE.toLowerCase() === 'true'
        : Number(process.env.SMTP_PORT || 465) === 465,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

const isEmailConfigured = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
const emailRecipient = () => process.env.CONTACT_EMAIL || process.env.SMTP_USER;
const fieldText = (value) => typeof value === 'string' ? value.trim() : '';

const sendPortfolioEmail = async ({ subject, text, replyTo }) => {
    await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: emailRecipient(),
        subject,
        text,
        ...(replyTo ? { replyTo } : {})
    });
};

// Basic GET Route for testing/health check
app.get('/', (req, res) => {
    res.status(200).json({ 
        success: true, 
        message: 'Backend server is up and running!' 
    });
});

// POST Route for Contact Form
app.post('/contact', async (req, res) => {
    const body = req.body || {};
    const name = fieldText(body.name);
    const email = fieldText(body.email);
    const phone = fieldText(body.phone);
    const message = fieldText(body.message);

    if (!name || !email || !message) {
        return res.status(400).json({ success: false, message: 'All fields are required.' });
    }

    if (!isEmailConfigured()) {
        return res.status(503).json({ success: false, message: 'Email service is not configured.' });
    }

    try {
        await sendPortfolioEmail({
            subject: `Portfolio contact: ${name.replace(/[\r\n]/g, ' ')}`,
            text: [
                'New message from the portfolio contact form.',
                '',
                `Name: ${name}`,
                `Email: ${email}`,
                `Phone: ${phone || 'Not provided'}`,
                '',
                message
            ].join('\n'),
            replyTo: email
        });

        return res.status(200).json({
            success: true, 
            message: 'Message received and email sent successfully!' 
        });
    } catch (error) {
        console.error('Error sending email:', error);
        return res.status(500).json({ success: false, message: 'Failed to send email. Check server configuration.' });
    }
});

app.post('/feedback', async (req, res) => {
    const body = req.body || {};
    const name = fieldText(body.name);
    const title = fieldText(body.title);
    const email = fieldText(body.email);
    const message = fieldText(body.message);
    const hasRating = body.rating !== undefined && body.rating !== null && body.rating !== '' && Number(body.rating) !== 0;
    const rating = Number(body.rating);

    if (!name || (!message && !hasRating)) {
        return res.status(400).json({ success: false, message: 'A name and feedback or rating are required.' });
    }
    if (hasRating && (!Number.isInteger(rating) || rating < 1 || rating > 5)) {
        return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5.' });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ success: false, message: 'Enter a valid email address.' });
    }
    if (!isEmailConfigured()) {
        return res.status(503).json({ success: false, message: 'Email service is not configured.' });
    }

    try {
        await sendPortfolioEmail({
            subject: `Portfolio feedback from ${name.replace(/[\r\n]/g, ' ')}`,
            text: [
                'New feedback from the portfolio website.',
                '',
                `Name: ${name}`,
                `Title: ${title || 'Not provided'}`,
                `Email: ${email || 'Not provided'}`,
                `Rating: ${hasRating ? `${rating}/5` : 'Not provided'}`,
                '',
                message || 'No written comment.'
            ].join('\n'),
            replyTo: email
        });
        return res.status(200).json({ success: true, message: 'Feedback sent successfully.' });
    } catch (error) {
        console.error('Error sending feedback email:', error);
        return res.status(500).json({ success: false, message: 'Failed to send feedback. Check server configuration.' });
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
