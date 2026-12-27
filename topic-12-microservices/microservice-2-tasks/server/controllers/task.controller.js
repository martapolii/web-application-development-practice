import axios from 'axios';
import { Task } from '../models/task.model.js';

export const getTasks = (req, res) => {
  res.json(Task.getAll());
};

export const createTask = async (req, res) => {
  const task = req.body;

  // Validate user ID by calling the Users microservice
  try {
    const userResponse = await axios.get('http://localhost:3001/users');
    const userExists = userResponse.data.some(user => user.id === task.userId);

    if (!userExists) {
      return res.status(400).json({ error: 'Invalid user ID' });
    }

    const createdTask = Task.create(task);
    res.status(201).json(createdTask);
  } catch (error) {
    res.status(500).json({ error: 'Error communicating with Users service' });
  }
};

export const updateTask = (req, res) => {
  const { id } = req.params;
  const updatedTask = req.body;

  const result = Task.update(id, updatedTask);
  res.json(result);
};

export const deleteTask = (req, res) => {
  const { id } = req.params;
  Task.delete(id);
  res.status(204).send();
};
