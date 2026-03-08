import express from 'express';
import bcrypt from 'bcryptjs';
import { User } from '../models/user.model.js';
import { buildAuthCookieOptions, signAuthToken } from '../utils/token.js';
import { requireAuth } from '../middleware/auth.middleware.js';

const router = express.Router();

const serializeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
});

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });

    if (existingUser) {
      return res.status(409).json({ message: 'Email is already registered.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      passwordHash,
      role: role === 'admin' ? 'admin' : 'developer',
    });

    const token = signAuthToken({ id: user._id.toString(), role: user.role, email: user.email });
    res.cookie('auth_token', token, buildAuthCookieOptions());

    return res.status(201).json({ user: serializeUser(user) });
  } catch (error) {
    return next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = signAuthToken({ id: user._id.toString(), role: user.role, email: user.email });
    res.cookie('auth_token', token, buildAuthCookieOptions());

    return res.json({ user: serializeUser(user) });
  } catch (error) {
    return next(error);
  }
});

router.post('/logout', (_req, res) => {
  res.clearCookie('auth_token', buildAuthCookieOptions());
  return res.status(204).send();
});

router.get('/me', requireAuth, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-passwordHash');

    if (!user) {
      return res.status(401).json({ message: 'Session is no longer valid.' });
    }

    return res.json({ user });
  } catch (error) {
    return next(error);
  }
});

export default router;
