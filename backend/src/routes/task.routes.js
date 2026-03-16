import express from 'express';
import mongoose from 'mongoose';
import { requireAuth, requireRole } from '../middleware/auth.middleware.js';
import { Task } from '../models/task.model.js';
import { Project } from '../models/project.model.js';
import { User } from '../models/user.model.js';

const router = express.Router();

const populateTaskQuery = (query) =>
  query
    .populate('project', 'name client status')
    .populate('assignedTo', 'name email role')
    .populate('createdBy', 'name email role');

router.get('/admin', requireAuth, requireRole(['admin']), async (_req, res, next) => {
  try {
    const tasks = await populateTaskQuery(Task.find().sort({ createdAt: -1 }));
    return res.json({ tasks });
  } catch (error) {
    return next(error);
  }
});

router.post('/', requireAuth, requireRole(['admin']), async (req, res, next) => {
  try {
    const { title, description, projectId, dueDate, assignedTo } = req.body;

    if (!title || !projectId) {
      return res.status(400).json({ message: 'Task title and project are required.' });
    }

    if (!mongoose.Types.ObjectId.isValid(projectId)) {
      return res.status(400).json({ message: 'Invalid project id.' });
    }

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Project not found.' });
    }

    let assigneeId = null;
    if (assignedTo) {
      if (!mongoose.Types.ObjectId.isValid(assignedTo)) {
        return res.status(400).json({ message: 'Invalid developer id.' });
      }
      const developer = await User.findOne({ _id: assignedTo, role: 'developer' });
      if (!developer) {
        return res.status(400).json({ message: 'Assigned user must be a developer.' });
      }
      assigneeId = developer._id;
    }

    const task = await Task.create({
      title: title.trim(),
      description: description?.trim() || '',
      project: projectId,
      dueDate: dueDate || null,
      assignedTo: assigneeId,
      createdBy: req.user.id,
    });

    const populatedTask = await populateTaskQuery(Task.findById(task._id));
    return res.status(201).json({ task: populatedTask });
  } catch (error) {
    return next(error);
  }
});

router.put('/:taskId/assign', requireAuth, requireRole(['admin']), async (req, res, next) => {
  try {
    const { taskId } = req.params;
    const { assignedTo } = req.body;

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      return res.status(400).json({ message: 'Invalid task id.' });
    }

    let assignee = null;
    if (assignedTo) {
      if (!mongoose.Types.ObjectId.isValid(assignedTo)) {
        return res.status(400).json({ message: 'Invalid developer id.' });
      }
      assignee = await User.findOne({ _id: assignedTo, role: 'developer' });
      if (!assignee) {
        return res.status(400).json({ message: 'Assigned user must be a developer.' });
      }
    }

    const task = await Task.findByIdAndUpdate(
      taskId,
      { assignedTo: assignee ? assignee._id : null },
      { new: true, runValidators: true },
    );

    if (!task) {
      return res.status(404).json({ message: 'Task not found.' });
    }

    const populatedTask = await populateTaskQuery(Task.findById(task._id));
    return res.json({ task: populatedTask });
  } catch (error) {
    return next(error);
  }
});

router.get('/my', requireAuth, requireRole(['developer']), async (req, res, next) => {
  try {
    const tasks = await populateTaskQuery(
      Task.find({ assignedTo: req.user.id }).sort({ dueDate: 1, createdAt: -1 }),
    );

    return res.json({ tasks });
  } catch (error) {
    return next(error);
  }
});

router.patch('/:taskId/status', requireAuth, requireRole(['developer']), async (req, res, next) => {
  try {
    const { taskId } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      return res.status(400).json({ message: 'Invalid task id.' });
    }

    if (!['todo', 'in-progress', 'blocked', 'completed'].includes(status)) {
      return res.status(400).json({ message: 'Invalid task status.' });
    }

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found.' });
    }

    if (!task.assignedTo || task.assignedTo.toString() !== req.user.id) {
      return res.status(403).json({ message: 'You can only update your assigned tasks.' });
    }

    task.status = status;
    await task.save();

    const populatedTask = await populateTaskQuery(Task.findById(task._id));
    return res.json({ task: populatedTask });
  } catch (error) {
    return next(error);
  }
});

export default router;
