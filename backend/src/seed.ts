import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User';

dotenv.config();

mongoose.connect(process.env.MONGO_URI as string)
.then(async () => {

  console.log('MongoDB Connected');

  // Delete old users
  await User.deleteMany({});

  // Hash passwords
  const adminPassword = await bcrypt.hash('admin123', 10);
  const userPassword = await bcrypt.hash('user123', 10);

  // Create users
  await User.create([
    {
      userId: 'admin',
      password: adminPassword,
      role: 'Admin',
      name: 'Admin User'
    },
    {
      userId: 'user',
      password: userPassword,
      role: 'General User',
      name: 'General User'
    }
  ]);

  console.log('Dummy Users Created');

  process.exit();

})
.catch((err) => {
  console.log(err);
});