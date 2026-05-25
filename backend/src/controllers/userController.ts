import { Response } from 'express';
import User from '../models/User';
import { AuthRequest } from '../middleware/authMiddleware';
import bcrypt from 'bcryptjs';

//GET PROFILE API

export const getProfile = async (
  req: AuthRequest,
  res: Response
) => {

  try {

    const user = await User.findById(req.user.id).select('-password');

    res.json(user);

  } catch (error) {

    res.status(500).json({
      message: 'Server Error'
    });

  }

};

//GET RECORDS API

export const getRecords = async (
    req: AuthRequest,
    res: Response
  ) => {
  
    try {
  
      const records = [
        {
          recordId: '1001',
          department: 'HR',
          status: 'Verified'
        },
        {
          recordId: '1002',
          department: 'Finance',
          status: 'Pending'
        },
        {
          recordId: '1003',
          department: 'Engineering',
          status: 'Approved'
        }
      ];
  
      // Simulate API delay
      setTimeout(() => {
  
        res.json(records);
  
      }, 3000);
  
    } catch (error) {
  
      res.status(500).json({
        message: 'Server Error'
      });
  
    }
  
  };

  //GET USER API

  export const getUsers = async (
    req: AuthRequest,
    res: Response
  ) => {
  
    try {
  
      const users = await User.find().select('-password');
  
      setTimeout(() => {
  
        res.json(users);
  
      }, 2000);
  
    } catch (error) {
  
      res.status(500).json({
        message: 'Server Error'
      });
  
    }
  
  };

  //CREATE USER API

  export const createUser = async (
    req: AuthRequest,
    res: Response
  ) => {
  
    try {
  
      const { userId, password, role, name } = req.body;
  
      const existingUser = await User.findOne({ userId });
  
      if (existingUser) {
  
        return res.status(400).json({
          message: 'User already exists'
        });
  
      }
  
      const hashedPassword = await bcrypt.hash(password, 10);
  
      const user = await User.create({
        userId,
        password: hashedPassword,
        role,
        name
      });
  
      res.status(201).json({
        message: 'User created successfully',
        user
      });
  
    } catch (error) {
  
      res.status(500).json({
        message: 'Server Error'
      });
  
    }
  
  };


  //UPDATE USER API

  export const updateUser = async (
    req: AuthRequest,
    res: Response
  ) => {
  
    try {
  
      const updatedUser = await User.findByIdAndUpdate(
  
        req.params.id,
  
        req.body,
  
        { new: true }
  
      ).select('-password');
  
      res.json({
        message: 'User updated successfully',
        updatedUser
      });
  
    } catch (error) {
  
      res.status(500).json({
        message: 'Server Error'
      });
  
    }
  
  };

  //DELETE USER API

  export const deleteUser = async (
    req: AuthRequest,
    res: Response
  ) => {
  
    try {
  
      await User.findByIdAndDelete(req.params.id);
  
      res.json({
        message: 'User deleted successfully'
      });
  
    } catch (error) {
  
      res.status(500).json({
        message: 'Server Error'
      });
  
    }
  
  };