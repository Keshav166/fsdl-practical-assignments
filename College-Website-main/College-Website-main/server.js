const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

// Middleware for parsing form data and serving static files
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/collegeDB')
    .then(() => console.log("Connected to MongoDB Successfully"))
    .catch(err => console.error("Could not connect to MongoDB:", err));

// 1. Course Schema and Model (For fetching data)
const courseSchema = new mongoose.Schema({
    title: String,
    duration: String,
    description: String
});
const Course = mongoose.model('Course', courseSchema);

// 2. Inquiry Schema and Model (For saving form data)
const inquirySchema = new mongoose.Schema({
    studentName: String,
    email: String,
    message: String
});
const Inquiry = mongoose.model('Inquiry', inquirySchema);

// --- Routes ---

// Serve the main HTML page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// API to fetch courses from MongoDB
app.get('/api/courses', async (req, res) => {
    try {
        const courses = await Course.find();
        res.json(courses);
    } catch (err) {
        res.status(500).send("Error fetching courses");
    }
});

// Route to handle inquiry form submission
app.post('/contact', async (req, res) => {
    try {
        const newInquiry = new Inquiry({
            studentName: req.body.name,
            email: req.body.email,
            message: req.body.message
        });
        await newInquiry.save();
        res.send("<h1>Inquiry Sent Successfully!</h1><a href='/'>Go Back</a>");
    } catch (err) {
        res.status(500).send("Error saving inquiry");
    }
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));