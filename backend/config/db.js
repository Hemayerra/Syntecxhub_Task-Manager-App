import mongoose from 'mongoose';

export default async function connectDB() {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI missing');
  await mongoose.connect(process.env.MONGO_URI, { dbName: process.env.MONGO_DB || 'task_manager' });
  console.log('✅ MongoDB connected');
}