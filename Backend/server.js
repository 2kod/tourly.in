require('dotenv').config(); // <-- NEW: Must be the very first line!
const express = require('express');
const path = require('path');
const mongoose = require('mongoose'); // <-- NEW: For MongoDB
const bcrypt = require('bcrypt');     // <-- NEW: For hashing passwords
const User = require('./models/user'); // <-- NEW: Our User blueprint

const app = express();
const port = 3000;

// --- NEW: Database Connection ---
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    // This message will show if you're connected
    console.log('✅ Connected to MongoDB'); 
  })
  .catch((err) => {
    // This message will show if it fails
    console.error('❌ MongoDB connection error:', err);
  });

// Middleware (same as before)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (same as before)
app.use(express.static(path.join(__dirname, '..')));

// --- API Endpoints ---

// Login Endpoint (Updated with real database logic)
app.post('/login', async (req, res) => { // <-- NEW: 'async'
  const { email, password } = req.body;
  console.log('Login attempt:', email);

  try {
    // 1. Find user in database by email
    const user = await User.findOne({ email: email });
    if (!user) {
      console.log('Login failed: User not found.');
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    // 2. Compare the provided password with the hashed password in the database
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log('Login failed: Password mismatch.');
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    // 3. If match, send success response
    console.log('Login successful for:', email);
    res.json({ success: true, message: 'Login successful!' });

  } catch (error) {
    console.error('Login server error:', error);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

// Sign Up Endpoint (Updated with real database logic)
app.post('/signup', async (req, res) => { // <-- NEW: 'async'
  const { name, email, password } = req.body;
  console.log('Signup attempt:', name, email);

  try {
    // 1. Check if email already exists
    const existingUser = await User.findOne({ email: email });
    if (existingUser) {
      console.log('Signup failed: Email already exists.');
      return res.status(400).json({ success: false, message: 'Email already in use.' });
    }

    // 2. Hash the password securely
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 3. Store the new user in the database
    const newUser = new User({
      name: name,
      email: email,
      password: hashedPassword // Store the HASHED password
    });

    await newUser.save(); // Save the user to the database

    console.log('Signup successful for:', email);
    res.status(201).json({ success: true, message: 'Account created successfully! Please log in.' });

  } catch (error) {
    console.error('Signup server error:', error);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

// Start the server (same as before)
app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});