import Task from '../models/Task.js';
import mongoose from 'mongoose';

export const createTask = async (req, res) => {
  const { title, description } = req.body || {};
  if (!title) return res.status(400).json({ message: 'Title required' });
  const task = await Task.create({ user: req.user._id, title, description });
  res.status(201).json(task);
};

export const getTasks = async (req, res) => {
  const { status, important, search, page = 1, limit = 12 } = req.query;
  const filter = { user: req.user._id };
  if (status === 'completed') filter.isCompleted = true;
  if (status === 'incompleted') filter.isCompleted = false;
  if (important === 'true') filter.isImportant = true;
  if (search) filter.title = { $regex: search, $options: 'i' };

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Task.find(filter).sort('-createdAt').skip(skip).limit(Number(limit)),
    Task.countDocuments(filter),
  ]);
  res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
};

export const updateTask = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Bad id' });
  const { title, description, isCompleted, isImportant } = req.body || {};
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { title, description, isCompleted, isImportant },
    { new: true }
  );
  if (!task) return res.status(404).json({ message: 'Not found' });
  res.json(task);
};

export const deleteTask = async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!task) return res.status(404).json({ message: 'Not found' });
  res.json({ ok: true });
};

export const toggleComplete = async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
  if (!task) return res.status(404).json({ message: 'Not found' });
  task.isCompleted = !task.isCompleted;
  await task.save();
  res.json(task);
};

export const toggleImportant = async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
  if (!task) return res.status(404).json({ message: 'Not found' });
  task.isImportant = !task.isImportant;
  await task.save();
  res.json(task);
};