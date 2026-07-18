// Loads the same coffee menu that used to live in the React app's
// src/data/coffees.js into MongoDB. Run with: npm run seed
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Coffee = require('./models/Coffee');

const COFFEES = [
  { name: 'Espresso', price: 120, desc: 'Strong and bold coffee', image: '/images/1.jpg' },
  { name: 'Cappuccino', price: 150, desc: 'Coffee with steamed milk foam', image: '/images/2.jpg' },
  { name: 'Latte', price: 160, desc: 'Coffee with milk and a hint of foam', image: '/images/3.jpg' },
  { name: 'Cold Coffee', price: 140, desc: 'Chilled coffee with milk, ice, and a sweet touch', image: '/images/4.jpg' },
  { name: 'Chocolate Coffee', price: 130, desc: 'Coffee blended with rich chocolate.', image: '/images/5.jpg' },
  { name: 'Coffee With Milk', price: 40, desc: 'Smooth coffee mixed with warm milk', image: '/images/6.jpg' },
];

async function seed() {
  await connectDB();

  await Coffee.deleteMany({});
  const created = await Coffee.insertMany(COFFEES);

  console.log(`Seeded ${created.length} coffees.`);
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
