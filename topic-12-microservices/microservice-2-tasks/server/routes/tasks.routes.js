import express from 'express';
import { getTasks, createTask, updateTask, deleteTask } from '../controllers/task.controller.js';

const router = express.Router();

router.get('/tasks', getTasks); // Read all
router.post('/tasks', createTask); // Create
router.put('/tasks/:id', updateTask); // Update
router.delete('/tasks/:id', deleteTask); // Delete

export default router;
