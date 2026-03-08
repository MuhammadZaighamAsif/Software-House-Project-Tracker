import mongoose from 'mongoose';

export const connectToDatabase = async (mongoUri) => {
  if (!mongoUri) {
    throw new Error('Missing MONGODB_URI. Add it to backend/.env.');
  }

  await mongoose.connect(mongoUri);
  console.log('MongoDB connected');
};
