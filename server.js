const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { body, validationResult } = require('express-validator');

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

// In-Memory Database (Sample Data)
let users = [
  { id: 1, name: 'Ali Khan', email: 'ali@example.com', role: 'Developer' }
];

// Custom Input Validation Middleware
const validateInput = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ status: 'error', errors: errors.array() });
  }
  next();
};

// ==========================================
// API Endpoints (GET / POST / DELETE)
// ==========================================

// 1. GET: Fetch all users
app.get('/api/users', (req, res) => {
  res.status(200).json({ status: 'success', data: users });
});

// 2. POST: Create User (With Validation)
app.post(
  '/api/users',
  [
    body('name').trim().notEmpty().withMessage('Name field is required.'),
    body('email').isEmail().withMessage('Provide a valid email address.')
  ],
  validateInput,
  (req, res) => {
    const { name, email, role } = req.body;
    
    const newUser = {
      id: users.length ? users[users.length - 1].id + 1 : 1,
      name,
      email,
      role: role || 'User'
    };

    users.push(newUser);
    res.status(201).json({ status: 'success', message: 'User added successfully!', data: newUser });
  }
);

// 3. DELETE: Remove User
app.delete('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id, 10);
  users = users.filter(u => u.id !== userId);
  res.status(200).json({ status: 'success', message: 'User deleted.' });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});