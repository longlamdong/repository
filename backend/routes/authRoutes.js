import express from 'express';
import jwt from 'jsonwebtoken';
import Admin from '../models/admin.js';
import User from '../models/user.js';
import protectAdmin from '../middleware/authMiddleware.js';

const router = express.Router();

// Generate Token helper
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'secret123', {
    expiresIn: '30d',
  });
};

// @desc    Auth user / admin & get token
// @route   POST /api/auth/login
// @access  Public
router.post('/login', async (req, res) => {
  const { emailOrUsername, password } = req.body;

  try {
    // 1. Check if it's an Admin
    const admin = await Admin.findOne({ username: emailOrUsername });
    if (admin && (await admin.matchPassword(password))) {
      return res.json({
        _id: admin._id,
        username: admin.username,
        isAdmin: true,
        token: generateToken(admin._id),
      });
    }

    // 2. Check if it's a regular User (lookup by email)
    const user = await User.findOne({ email: emailOrUsername.toLowerCase() });
    if (user && (await user.matchPassword(password))) {
      return res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        isAdmin: false,
        token: generateToken(user._id),
      });
    }

    res.status(401).json({ message: 'Tài khoản hoặc mật khẩu không hợp lệ' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
router.post('/register', async (req, res) => {
  const { name, email, password, phone, address } = req.body;

  try {
    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return res.status(400).json({ message: 'Email này đã được đăng ký' });
    }

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      phone,
      address,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        isAdmin: false,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Thông tin đăng ký không hợp lệ' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get all registered users
// @route   GET /api/auth/users
// @access  Private (Admin)
router.get('/users', protectAdmin, async (req, res) => {
  try {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete a user
// @route   DELETE /api/auth/users/:id
// @access  Private (Admin)
router.delete('/users/:id', protectAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (user) {
      await User.deleteOne({ _id: req.params.id });
      res.json({ message: 'Đã xóa người dùng thành công' });
    } else {
      res.status(404).json({ message: 'Không tìm thấy người dùng' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
