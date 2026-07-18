const express = require('express');
const { body, validationResult } = require('express-validator');
const Contact = require('../models/Contact');

const router = express.Router();

// POST /api/contact - anyone can send a message
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('A valid email is required'),
    body('message').trim().isLength({ min: 5 }).withMessage('Message is too short'),
  ],
  async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    try {
      const { name, email, message } = req.body;
      const contact = await Contact.create({ name, email, message });
      res.status(201).json({ message: 'Thanks for reaching out! We will get back to you soon.', contact });
    } catch (err) {
      next(err);
    }
  }
);

module.exports = router;
