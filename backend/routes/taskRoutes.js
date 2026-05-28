const express = require('express');
const router = express.Router();
const {
  getTasks, getTask, createTask, updateTask,
  toggleTaskStatus, deleteTask, clearCompleted, getAllTasksAdmin,
} = require('../controllers/taskController');
const { protect, authorize } = require('../middleware/authMiddleware');
const { validateTask } = require('../middleware/validateMiddleware');

router.use(protect);

router.route('/')
  .get(getTasks)
  .post(validateTask, createTask);

router.delete('/completed', clearCompleted);
router.get('/admin/all', authorize('admin'), getAllTasksAdmin);

router.route('/:id')
  .get(getTask)
  .put(validateTask, updateTask)
  .delete(deleteTask);

router.patch('/:id/toggle', toggleTaskStatus);

module.exports = router;
