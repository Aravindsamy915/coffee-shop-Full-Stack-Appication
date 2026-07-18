const express = require('express');
const Order = require('../models/Order');
const Coffee = require('../models/Coffee');
const protect = require('../middleware/auth');

const router = express.Router();

// POST /api/orders - place an order (expects { items: [{ coffeeId, quantity }] })
router.post('/', protect, async (req, res, next) => {
  try {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Order must include at least one item' });
    }

    // Look up real prices server-side rather than trusting the client,
    // so someone can't submit a fake/lower price from the browser.
    const coffeeIds = items.map((i) => i.coffeeId);
    const coffees = await Coffee.find({ _id: { $in: coffeeIds } });

    const orderItems = items.map((i) => {
      const coffee = coffees.find((c) => c._id.toString() === i.coffeeId);
      if (!coffee) {
        throw Object.assign(new Error(`Coffee ${i.coffeeId} not found`), { statusCode: 400 });
      }
      return {
        coffee: coffee._id,
        name: coffee.name,
        price: coffee.price,
        quantity: i.quantity || 1,
      };
    });

    const total = orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const order = await Order.create({
      user: req.userId,
      items: orderItems,
      total,
    });

    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
});

// GET /api/orders - the logged-in user's own order history
router.get('/', protect, async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.userId }).sort('-createdAt');
    res.json(orders);
  } catch (err) {
    next(err);
  }
});

// GET /api/orders/:id
router.get('/:id', protect, async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.userId });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
