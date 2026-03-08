import jwt from 'jsonwebtoken';

const TOKEN_EXPIRES_IN = '1d';

export const buildAuthCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 24 * 60 * 60 * 1000,
});

export const signAuthToken = (payload) => {
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    throw new Error('Missing JWT_SECRET. Add it to backend/.env.');
  }

  return jwt.sign(payload, jwtSecret, { expiresIn: TOKEN_EXPIRES_IN });
};

export const verifyAuthToken = (token) => {
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    throw new Error('Missing JWT_SECRET. Add it to backend/.env.');
  }

  return jwt.verify(token, jwtSecret);
};
