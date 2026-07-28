const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Appointment = require('./models/Appointment');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

mongoose.connect('mongodb://127.0.0.1:27017/bookingDB')
    .then(() => console.log('Booking DB Connected'))
    .catch(err => console.error('Connection Error:', err));

// API: Book a new appointment with Conflict Check
app.post('/api/bookings', async (req, res) => {
    try {
        const { appointmentDate, timeSlot } = req.body;

        // Check if the slot is already taken
        const conflict = await Appointment.findOne({ appointmentDate, timeSlot });

        if (conflict) {
            // This stops the code here and sends an error to the frontend
            return res.status(400).json({ 
                message: "This slot is already booked! Please pick a different time." 
            });
        }

        const newBooking = new Appointment(req.body);
        await newBooking.save();
        res.status(201).json({ message: "Booking confirmed!", data: newBooking });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// API: Get all appointments
app.get('/api/bookings', async (req, res) => {
    try {
        const bookings = await Appointment.find().sort({ appointmentDate: 1 });
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Booking Server: http://localhost:${PORT}`));