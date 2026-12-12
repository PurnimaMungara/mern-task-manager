import mongoose from 'mongoose';
import Task from '../models/Task.js';

const validId = (id) => mongoose.isValidObjectId(id);

export async function getTasks(req, res, next) {
  try {
    const { status, priority, search } = req.query;
    const filter = {};
    if (status && ['Pending', 'Completed'].includes(status)) filter.status = status;
    if (priority && ['Low', 'Medium', 'High'].includes(priority)) filter.priority = priority;
    if (search?.trim()) filter.$or = [
      { title: { $regex: search.trim(), $options: 'i' } },
      { description: { $regex: search.trim(), $options: 'i' } }
    ];
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: tasks.length, data: tasks });
  } catch (error) { next(error); }
}

export async function getTask(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid task ID' });
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, data: task });
  } catch (error) { next(error); }
}

export async function createTask(req, res, next) {
  try {
    const { title, description, priority, status, dueDate } = req.body;
    if (!title || typeof title !== 'string' || title.trim().length < 2)
      return res.status(400).json({ success: false, message: 'Title must contain at least 2 characters' });
    if (title.trim().length > 100) return res.status(400).json({ success: false, message: 'Title cannot exceed 100 characters' });
    if (priority && !['Low', 'Medium', 'High'].includes(priority))
      return res.status(400).json({ success: false, message: 'Priority must be Low, Medium or High' });
    if (status && !['Pending', 'Completed'].includes(status))
      return res.status(400).json({ success: false, message: 'Status must be Pending or Completed' });
    if (dueDate && Number.isNaN(Date.parse(dueDate)))
      return res.status(400).json({ success: false, message: 'Due date is invalid' });
    const task = await Task.create({ title: title.trim(), description, priority, status, dueDate: dueDate || null });
    res.status(201).json({ success: true, message: 'Task created', data: task });
  } catch (error) { next(error); }
}

export async function updateTask(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid task ID' });
    const allowed = ['title', 'description', 'priority', 'status', 'dueDate'];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    if ('title' in updates && (typeof updates.title !== 'string' || updates.title.trim().length < 2))
      return res.status(400).json({ success: false, message: 'Title must contain at least 2 characters' });
    if ('priority' in updates && !['Low', 'Medium', 'High'].includes(updates.priority))
      return res.status(400).json({ success: false, message: 'Invalid priority' });
    if ('status' in updates && !['Pending', 'Completed'].includes(updates.status))
      return res.status(400).json({ success: false, message: 'Invalid status' });
    if ('dueDate' in updates && updates.dueDate && Number.isNaN(Date.parse(updates.dueDate)))
      return res.status(400).json({ success: false, message: 'Due date is invalid' });
    if (updates.title) updates.title = updates.title.trim();
    const task = await Task.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, message: 'Task updated', data: task });
  } catch (error) { next(error); }
}

export async function toggleTask(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid task ID' });
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    task.status = task.status === 'Completed' ? 'Pending' : 'Completed';
    await task.save();
    res.json({ success: true, message: 'Task status changed', data: task });
  } catch (error) { next(error); }
}

export async function deleteTask(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid task ID' });
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, message: 'Task deleted' });
  } catch (error) { next(error); }
}
