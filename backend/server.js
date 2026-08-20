const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

// Custom middleware: requestLogger
// Logs: [METHOD] [PATH] [TIMESTAMP]
const requestLogger = (req, res, next) => {
  const method = req.method;
  const path = req.path;
  const timestamp = new Date().toISOString();
  console.log(`[${method}] ${path} [${timestamp}]`);
  next();
};

// Global Middlewares
app.use(requestLogger);
app.use(express.json());

// Hardcoded initial data for Practical-exam simulation
const doctors = [
  { id: '1', name: 'Dr. Alice Smith', email: 'alice.smith@medcare.com', specialisation: 'Cardiology', available: true },
  { id: '2', name: 'Dr. Bob Johnson', email: 'bob.johnson@medcare.com', specialisation: 'Pediatrics', available: false },
  { id: '3', name: 'Dr. Charlie Brown', email: 'charlie.brown@medcare.com', specialisation: 'Dermatology', available: true }
];

const appointments = [
  {
    id: 'a1',
    patientName: 'John Doe',
    doctorName: 'Dr. Alice Smith',
    date: '2026-08-21',
    timeSlot: '10:00 AM - 10:30 AM',
    status: 'confirmed'
  },
  {
    id: 'a2',
    patientName: 'Jane Smith',
    doctorName: 'Dr. Charlie Brown',
    date: '2026-08-22',
    timeSlot: '02:00 PM - 02:30 PM',
    status: 'pending'
  }
];

// API Routes

// GET /api/v1/doctors - Return all doctors (200)
app.get('/api/v1/doctors', (req, res) => {
  res.status(200).json(doctors);
});

// GET /api/v1/appointments - Return all appointments (200)
app.get('/api/v1/appointments', (req, res) => {
  res.status(200).json(appointments);
});

// POST /api/v1/appointments - Create new appointment (201)
app.post('/api/v1/appointments', (req, res) => {
  const { patientName, doctorName, date, timeSlot } = req.body;

  // Simple server validation check
  if (!patientName || !doctorName || !date || !timeSlot) {
    return res.status(400).json({ error: 'Bad Request', message: 'All fields are required.' });
  }

  // Get today's local date in YYYY-MM-DD format
  const todayObj = new Date();
  const year = todayObj.getFullYear();
  const month = String(todayObj.getMonth() + 1).padStart(2, '0');
  const day = String(todayObj.getDate()).padStart(2, '0');
  const todayStr = `${year}-${month}-${day}`;

  // Get max date (+30 days) in YYYY-MM-DD format
  const maxDateObj = new Date();
  maxDateObj.setDate(maxDateObj.getDate() + 30);
  const maxYear = maxDateObj.getFullYear();
  const maxMonth = String(maxDateObj.getMonth() + 1).padStart(2, '0');
  const maxDay = String(maxDateObj.getDate()).padStart(2, '0');
  const maxDateStr = `${maxYear}-${maxMonth}-${maxDay}`;

  if (date < todayStr) {
    return res.status(400).json({ error: 'Bad Request', message: 'Appointment date cannot be in the past.' });
  }

  if (date > maxDateStr) {
    return res.status(400).json({ error: 'Bad Request', message: 'Appointment date must be within 30 days from today.' });
  }

  const newAppointment = {
    id: 'a' + (appointments.length + 1),
    patientName,
    doctorName,
    date,
    timeSlot,
    status: 'pending' // Default status
  };

  appointments.push(newAppointment);
  res.status(201).json(newAppointment);
});

// Global Error Handler Middleware
// Must be registered as the last middleware
app.use((err, req, res, next) => {
  console.error('[Error Handler Log]:', err.message);
  
  // Handle JSON parsing syntax errors from body-parser
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Invalid JSON payload.'
    });
  }

  res.status(500).json({
    error: 'Internal Server Error',
    message: 'Something went wrong on the server.'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
