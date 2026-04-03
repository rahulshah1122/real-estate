const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { users } = require('../db/database');

const SECRET_KEY = 'your_jwt_secret_key_change_this_in_production';

// Validate email format
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate password strength
const validatePassword = (password) => {
  return password && password.length >= 6;
};

// Register a new user
const registerUser = (req, res) => {
  try {
    const { email, password, name, role } = req.body;

    // Validate input
    if (!email || !password || !name || !role) {
      return res.status(400).json({ 
        success: false,
        message: 'All fields (email, password, name, role) are required.' 
      });
    }

    // Validate email format
    if (!validateEmail(email)) {
      return res.status(400).json({ 
        success: false,
        message: 'Please enter a valid email address.' 
      });
    }

    // Validate password strength
    if (!validatePassword(password)) {
      return res.status(400).json({ 
        success: false,
        message: 'Password must be at least 6 characters long.' 
      });
    }

    // Validate name
    if (name.trim().length < 2) {
      return res.status(400).json({ 
        success: false,
        message: 'Name must be at least 2 characters long.' 
      });
    }

    // Check if user already exists
    const existingUser = users.find(user => user.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      return res.status(409).json({ 
        success: false,
        message: 'User with this email already exists.' 
      });
    }

    // Hash password
    const hashedPassword = bcrypt.hashSync(password, 10);

    // Save user
    const newUser = { 
      id: users.length + 1, 
      email: email.toLowerCase(), 
      password: hashedPassword, 
      name: name.trim(), 
      role: role.toLowerCase(),
      createdAt: new Date().toISOString()
    };
    users.push(newUser);

    res.status(201).json({ 
      success: true,
      message: 'User registered successfully. Please log in.' 
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ 
      success: false,
      message: 'An error occurred during registration. Please try again.' 
    });
  }
};

// Login a user
const loginUser = (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ 
        success: false,
        message: 'Email and password are required.' 
      });
    }

    // Find user
    const user = users.find(user => user.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return res.status(401).json({ 
        success: false,
        message: 'Invalid email or password.' 
      });
    }

    // Check password
    const isPasswordValid = bcrypt.compareSync(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ 
        success: false,
        message: 'Invalid email or password.' 
      });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name, role: user.role }, 
      SECRET_KEY, 
      { expiresIn: '24h' }
    );

    res.status(200).json({ 
      success: true,
      message: 'Login successful.',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false,
      message: 'An error occurred during login. Please try again.' 
    });
  }
};

module.exports = { registerUser, loginUser };