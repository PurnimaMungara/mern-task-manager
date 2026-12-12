import { Router } from 'express';
import { createTask, getTasks, getTask, updateTask, toggleTask, deleteTask } from '../controllers/taskController.js';

const router = Router();
router.route('/').get(getTasks).post(createTask);
router.route('/:id').get(getTask).put(updateTask).delete(deleteTask);
router.patch('/:id/toggle', toggleTask);
export default router;
