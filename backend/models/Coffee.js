const mongoose = require('mongoose');

const coffeeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    desc: { type: String, required: true },
    image: { type: String, default: '' }, // e.g. "/images/1.jpg"
  },
  { timestamps: true }
);

module.exports = mongoose.model('Coffee', coffeeSchema);
