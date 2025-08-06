import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();
await mongoose.connect(process.env.MONGO_URI);

const seedUsers = async () => {
  await User.deleteMany();
  await User.create([
    {
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'Admin',
    },
    {
      name: 'Legal User',
      email: 'legal@example.com',
      password: 'legal123',
      role: 'Legal',
    },
  ]);

  console.log('Users seeded');
  process.exit();
};

seedUsers();
