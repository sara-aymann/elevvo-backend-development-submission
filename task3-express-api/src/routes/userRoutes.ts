import { Router } from 'express';
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from '../controllers/userController';
import { requireAPIKey } from '../middleware/requireApiKey';

const router = Router();

// Reads are open; writes require the bonus x-api-key security middleware.
router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.post('/', requireAPIKey, createUser);
router.put('/:id', requireAPIKey, updateUser);
router.delete('/:id', requireAPIKey, deleteUser);

export default router;
