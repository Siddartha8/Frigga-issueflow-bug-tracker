require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const connectDB = require('../config/db');

const seedAdmin = async () => {
  await connectDB();
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error('Missing ADMIN_NAME, ADMIN_EMAIL, or ADMIN_PASSWORD');
    await mongoose.disconnect();
    process.exit(1);
  }
  if (ADMIN_PASSWORD.length < 8) {
    console.error('ADMIN_PASSWORD must contain at least 8 characters');
    await mongoose.disconnect();
    process.exit(1);
  }
  const email = ADMIN_EMAIL.trim().toLowerCase();
  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log('Admin account already exists');
  } else {
    await Admin.create({
      fullName: ADMIN_NAME.trim(),
      email,
      password: ADMIN_PASSWORD,
      role: 'admin',
    });
    console.log('Admin account created');
  }
  await mongoose.disconnect();
};

seedAdmin();
