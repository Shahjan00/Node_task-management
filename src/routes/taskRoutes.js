const express = require('express');
const { authenticate } = require('../middleware/auth');
const { validate, createTaskSchema, updateTaskSchema, validateObjectId } = require('../utils/validation');
const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require('../controllers/taskController');

const router = express.Router();

// All task routes are protected
router.use(authenticate);

// Create a new task
router.post('/', validate(createTaskSchema), createTask);

// Get all tasks for the authenticated user
router.get('/', getAllTasks);

// Get a single task by ID
router.get('/:id', validateObjectId, getTaskById);

// Update a task
router.patch('/:id', [validateObjectId, validate(updateTaskSchema)], updateTask);

// Delete a task
router.delete('/:id', validateObjectId, deleteTask);

module.exports = router;
