import express from 'express';
import Contact from '../models/contact.js';
import protectAdmin from '../middleware/authMiddleware.js';

const router = express.Router();

// @desc    Submit a new contact message
// @route   POST /api/contacts
// @access  Public
router.post('/', async (req, res) => {
  const { name, phone, email, subject, message } = req.body;

  try {
    const contact = new Contact({
      name,
      phone,
      email,
      subject,
      message,
    });

    const createdContact = await contact.save();
    res.status(201).json(createdContact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get all contact messages
// @route   GET /api/contacts
// @access  Private (Admin)
router.get('/', protectAdmin, async (req, res) => {
  try {
    const contacts = await Contact.find({}).sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Mark a contact message as read
// @route   PUT /api/contacts/:id/read
// @access  Private (Admin)
router.put('/:id/read', protectAdmin, async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (contact) {
      contact.status = 'Read';
      const updatedContact = await contact.save();
      res.json(updatedContact);
    } else {
      res.status(404).json({ message: 'Message not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
