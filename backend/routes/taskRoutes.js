import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import {
  createTask, getTasks, updateTask, deleteTask, toggleComplete, toggleImportant
} from '../controllers/taskController.js';

const router = Router();
router.use(requireAuth);

router.get('/', getTasks);
router.post('/', createTask);
router.patch('/:id', updateTask);
router.delete('/:id', deleteTask);
router.post('/:id/toggle-complete', toggleComplete);
router.post('/:id/toggle-important', toggleImportant);

export default router;