import { api } from './client';

export const listTasks = (params = {}, token) => {
  const q = new URLSearchParams(params).toString();
  return api(`/tasks${q ? `?${q}` : ''}`, { token });
};

export const createTask = (data, token) => api('/tasks', { method: 'POST', body: data, token });

export const updateTask = (id, data, token) =>
  api(`/tasks/${id}`, { method: 'PATCH', body: data, token });

export const removeTask = (id, token) => api(`/tasks/${id}`, { method: 'DELETE', token });

export const toggleComplete = (id, token) =>
  api(`/tasks/${id}/toggle-complete`, { method: 'POST', token });

export const toggleImportant = (id, token) =>
  api(`/tasks/${id}/toggle-important`, { method: 'POST', token });