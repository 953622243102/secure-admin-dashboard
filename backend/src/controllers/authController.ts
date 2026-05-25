import { Request, Response } from 'express';
import User from '../models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const login = async (req: Request, res: Response) => {
  try {
    const { userId, password, role } = req.body;

    const user = await User.findOne({ userId });

    if (!user) {
      return res.status(400).json({
        message: 'User not found'
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: 'Invalid credentials'
      });
    }

    if (user.role !== role) {
      return res.status(400).json({
        message: 'Invalid role'
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET as string,
      {
        expiresIn: '1d'
      }
    );

    setTimeout(() => {
      res.json({
        token,
        user
      });
    }, 3000);

  } catch (error) {
    res.status(500).json({
      message: 'Server Error'
    });
  }
};