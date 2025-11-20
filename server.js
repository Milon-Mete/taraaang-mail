const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("Connected to Database"))
  .catch(err => console.log("Database Error:", err));

// Schema
const quoteSchema = new mongoose.Schema({
    name: String,
    email: String,
    mobile: String,
    service: String,
    message: String,
    date: { type: Date, default: Date.now }
});

const Quote = mongoose.model('Quote', quoteSchema);

// Test route
app.get("/", (req, res) => {
    res.send("API is working");
});

// POST - Save form
app.post('/submit', async (req, res) => {
    try {
        const newQuote = new Quote(req.body);
        await newQuote.save();
        res.status(201).json({ message: "Data Saved!" });
        console.log("New Form Submission:", req.body);
    } catch (error) {
        res.status(500).json({ message: "Error saving data" });
    }
});

// GET - Fetch all messages
app.get('/messages', async (req, res) => {
    try {
        const messages = await Quote.find().sort({ date: -1 });
        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({ message: "Error fetching messages" });
    }
});

// Start Server
app.listen(8000, () => {
    console.log("Server running on http://localhost:8000");
});
