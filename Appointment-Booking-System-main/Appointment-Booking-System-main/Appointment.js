const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    serviceType: { type: String, enum: ['Car Inspection', 'Bike Service', 'Test Drive'], required: true },
    appointmentDate: { type: String, required: true }, // Format: YYYY-MM-DD
    timeSlot: { type: String, required: true }, // e.g., "10:00 AM"
    status: { type: String, default: 'Confirmed' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Appointment', appointmentSchema);