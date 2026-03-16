import express from 'express';
import mongoose from 'mongoose';
import { requireAuth, requireRole } from '../middleware/auth.middleware.js';
import { Project } from '../models/project.model.js';

const router = express.Router();

router.use(requireAuth, requireRole(['admin']));

const sanitizeProjectPayload = (payload) => {
  const sanitized = {
    name: payload.name?.trim(),
    client: payload.client?.trim(),
    description: payload.description?.trim() || '',
    status: payload.status || 'planning',
    startDate: payload.startDate || null,
    endDate: payload.endDate || null,
  };

  return sanitized;
};

router.get('/', async (_req, res, next) => {
  try {
    const projects = await Project.find()
      .populate('assignedDevelopers', 'name email')
      .sort({ createdAt: -1 });
    return res.json({ projects });
  } catch (error) {
    return next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const data = sanitizeProjectPayload(req.body || {});

    if (!data.name || !data.client) {
      return res.status(400).json({ message: 'Project name and client are required.' });
    }

    const project = await Project.create({
      ...data,
      createdBy: req.user.id,
    });

    return res.status(201).json({ project });
  } catch (error) {
    return next(error);
  }
});

router.put('/:projectId', async (req, res, next) => {
  try {
    const { projectId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(projectId)) {
      return res.status(400).json({ message: 'Invalid project id.' });
    }

    const data = sanitizeProjectPayload(req.body || {});

    if (!data.name || !data.client) {
      return res.status(400).json({ message: 'Project name and client are required.' });
    }

    const project = await Project.findByIdAndUpdate(projectId, data, {
      new: true,
      runValidators: true,
    });

    if (!project) {
      return res.status(404).json({ message: 'Project not found.' });
    }

    return res.json({ project });
  } catch (error) {
    return next(error);
  }
});

router.delete('/:projectId', async (req, res, next) => {
  try {
    const { projectId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(projectId)) {
      return res.status(400).json({ message: 'Invalid project id.' });
    }

    const project = await Project.findByIdAndDelete(projectId);

    if (!project) {
      return res.status(404).json({ message: 'Project not found.' });
    }

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
});

export default router;
