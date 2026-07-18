const express = require('express');
const Coffee = require('../models/Coffee');
const protect = require('../middleware/auth');

const router = express.Router();

// GET /api/menu - anyone can view the menu
router.get('/', async (req, res, next) => {
  try {
    const coffees = await Coffee.find().sort('name');
    res.json(coffees);
  } catch (err) {
    next(err);
  }
});

// GET /api/menu/:id
router.get('/:id', async (req, res, next) => {
  try {
    const coffee = await Coffee.findById(req.params.id);
    if (!coffee) return res.status(404).json({ message: 'Coffee not found' });
    res.json(coffee);
  } catch (err) {
    next(err);
  }
});

// POST /api/menu - add a new item (logged-in users; swap for an admin check if you add roles)
router.post('/', protect, async (req, res, next) => {
  try {
    const { name, price, desc, image } = req.body;
    if (!name || !price || !desc) {
      return res.status(400).json({ message: 'name, price and desc are required' });
    }
    const coffee = await Coffee.create({ name, price, desc, image });
    res.status(201).json(coffee);
  } catch (err) {
    next(err);
  }
});

// PUT /api/menu/:id
router.put('/:id', protect, async (req, res, next) => {
  try {
    const coffee = await Coffee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!coffee) return res.status(404).json({ message: 'Coffee not found' });
    res.json(coffee);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/menu/:id
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const coffee = await Coffee.findByIdAndDelete(req.params.id);
    if (!coffee) return res.status(404).json({ message: 'Coffee not found' });
    res.json({ message: 'Coffee deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
