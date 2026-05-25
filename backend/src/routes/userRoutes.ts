import express from 'express';
import { getProfile, 
    getRecords, 
    getUsers,
    createUser,
    updateUser,
    deleteUser } from '../controllers/userController';
import { protect, admin } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/profile', protect, getProfile);
router.get('/records', protect, getRecords);
router.get('/', protect, admin, getUsers);

router.post('/', protect, admin, createUser);

router.put('/:id', protect, admin, updateUser);

router.delete('/:id', protect, admin, deleteUser);

export default router;