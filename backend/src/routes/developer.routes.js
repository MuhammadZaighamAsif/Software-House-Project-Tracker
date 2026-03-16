import express from 'express';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { requireAuth, requireRole } from '../middleware/auth.middleware.js';
import { User } from '../models/user.model.js';
import { Project } from '../models/project.model.js';

const router = express.Router();

router.use(requireAuth, requireRole(['admin']));

router.get('/', async (_req, res, next) => {
  try {
    const developers = await User.find({ role: 'developer' })
      .select('_id name email createdAt')
      .sort({ createdAt: -1 });

    return res.json({ developers });
  } catch (error) {
    return next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({ message: 'Email is already registered.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const developer = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      role: 'developer',
    });

    return res.status(201).json({
      developer: {
        _id: developer._id,
        name: developer.name,
        email: developer.email,
        role: developer.role,
      },
    });
  } catch (error) {
    return next(error);
  }
});

router.get('/workload', async (_req, res, next) => {
  try {
    const workload = await User.aggregate([
      { $match: { role: 'developer' } },
      {
        $lookup: {
          from: 'projects',
          localField: '_id',
          foreignField: 'assignedDevelopers',
          as: 'assignedProjects',
        },
      },
      {
        $project: {
          _id: 1,
          name: 1,
          email: 1,
          projectCount: { $size: '$assignedProjects' },
        },
      },
      { $sort: { projectCount: -1, name: 1 } },
    ]);

    return res.json({ workload });
  } catch (error) {
    return next(error);
  }
});

router.put('/project/:projectId/assign', async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const { developerIds } = req.body;

    if (!mongoose.Types.ObjectId.isValid(projectId)) {
      return res.status(400).json({ message: 'Invalid project id.' });
    }

    if (!Array.isArray(developerIds)) {
      return res.status(400).json({ message: 'developerIds must be an array.' });
    }

    const invalidId = developerIds.find((id) => !mongoose.Types.ObjectId.isValid(id));
    if (invalidId) {
      return res.status(400).json({ message: 'Invalid developer id in assignment list.' });
    }

    const developers = await User.find({
      _id: { $in: developerIds },
      role: 'developer',
    }).select('_id');

    if (developers.length !== developerIds.length) {
      return res.status(400).json({ message: 'One or more developers are invalid.' });
    }

    const project = await Project.findByIdAndUpdate(
      projectId,
      { assignedDevelopers: developerIds },
      { new: true, runValidators: true },
    ).populate('assignedDevelopers', 'name email');

    if (!project) {
      return res.status(404).json({ message: 'Project not found.' });
    }

    return res.json({ project });
  } catch (error) {
    return next(error);
  }
});

export default router;
