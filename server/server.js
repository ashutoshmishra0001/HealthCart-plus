const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const path = require('path');

// Load environment variables
dotenv.config();

// Connect to the database
connectDB();

const app = express();

// --- NEW CORS CONFIGURATION ---
const corsOptions = {
  origin: process.env.CLIENT_URL, // This will be your deployed frontend URL
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

app.use(express.json()); // To parse JSON bodies

// Define API Routes
app.get('/', (req, res) => {
  res.send('HealthCart+ API is running...');
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/doctors', require('./routes/doctorRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));



const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));