
import React, { useEffect, useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import Sidebar from '../components/Home/Sidebar';
import AuthModal from '../components/Auth/AuthModal';

import TaskCard from '../components/Home/TaskCard';

export default function Home() {
 
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  });
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signin'); 

  const handleOpenSignIn = () => {
    setAuthMode('signin');
    setAuthOpen(true);
  };
  const handleOpenSignUp = () => {
    setAuthMode('signup');
    setAuthOpen(true);
  };
  const handleAuthSuccess = (u) => {
   
    localStorage.setItem('user', JSON.stringify(u));
    setUser(u);
  };
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    
  };

  const [filter, setFilter] = useState(() => localStorage.getItem('filter') || 'all');
  useEffect(() => localStorage.setItem('filter', filter), [filter]);

  
  const [tasks, setTasks] = useState(() => {
    const raw = localStorage.getItem('tasks');
    return raw ? JSON.parse(raw) : [];
  });
  useEffect(() => localStorage.setItem('tasks', JSON.stringify(tasks)), [tasks]);

  // Add form
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');

  // Edit form
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [editDesc, setEditDesc] = useState('');

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (filter === 'important') return t.important;
      if (filter === 'completed') return t.completed;
      if (filter === 'incompleted') return !t.completed;
      return true;
    });
  }, [tasks, filter]);

  // CRUD (local)
  const onAddTask = () => {
    if (!newTitle.trim() && !newDesc.trim()) return;
    setTasks((prev) => [
      { id: Date.now(), text: newTitle || 'Untitled Task', description: newDesc || '', completed: false, important: false },
      ...prev,
    ]);
    setNewTitle('');
    setNewDesc('');
    setShowAddForm(false);
  };

  const onToggleComplete = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const onToggleImportant = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, important: !t.important } : t)));
  };

  const onDelete = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const startEdit = (id, title, description) => {
    setEditingId(id);
    setEditText(title || '');
    setEditDesc(description || '');
  };

  const saveEdit = () => {
    setTasks((prev) =>
      prev.map((t) => (t.id === editingId ? { ...t, text: editText, description: editDesc } : t))
    );
    setEditingId(null);
    setEditText('');
    setEditDesc('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
    setEditDesc('');
  };

  return (
    <div className="flex h-screen gap-3 p-3">
      {/* Sidebar */}
      <div className="rounded-lg border border-gray-700 bg-gray-800 flex-shrink-0">
        <Sidebar
          currentFilter={filter}
          onFilter={setFilter}
          user={user}
          onOpenSignIn={handleOpenSignIn}
          onOpenSignUp={handleOpenSignUp}
          onLogout={handleLogout}
        />
      </div>

      {/* Board */}
      <div className="flex-1 rounded-lg border border-gray-700 bg-gray-800 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-dashed border-gray-700">
          <h2 className="text-gray-100 font-semibold">Tasks</h2>
          <button
            className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded text-gray-200 text-sm"
            title="Settings"
          >
            ⚙
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto flex-1">
          {/* Add Drawer */}
          {showAddForm && (
            <div className="mb-5 flex flex-col gap-3 pb-4 border-b border-gray-700">
              <input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onAddTask()}
                placeholder="Task name"
                className="p-3 bg-gray-700 text-white border border-gray-600 rounded focus:outline-none focus:border-blue-500"
                autoFocus
              />
              <textarea
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Task description (optional)"
                className="p-3 bg-gray-700 text-white border border-gray-600 rounded focus:outline-none focus:border-blue-500 h-20 resize-none"
              />
              <div className="flex gap-2">
                <button
                  onClick={onAddTask}
                  className="flex-1 p-3 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center justify-center gap-2 font-medium transition"
                >
                  <Plus className="h-5 w-5" /> Add Task
                </button>
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setNewTitle('');
                    setNewDesc('');
                  }}
                  className="flex-1 p-3 bg-gray-700 text-white rounded hover:bg-gray-600 font-medium transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Cards */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 auto-rows-max">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                editingId={editingId}
                editText={editText}
                editDesc={editDesc}
                onStartEdit={startEdit}
                onChangeEditText={setEditText}
                onChangeEditDesc={setEditDesc}
                onSaveEdit={saveEdit}
                onCancelEdit={cancelEdit}
                onToggleComplete={onToggleComplete}
                onToggleImportant={onToggleImportant}
                onDelete={onDelete}
              />
            ))}

            {/* Add card */}
            <li
              onClick={() => setShowAddForm(true)}
              className="p-4 bg-gray-800 rounded-lg border-2 border-dashed border-gray-700 hover:border-gray-500 hover:bg-gray-750/20 cursor-pointer transition-all duration-300 flex flex-col items-center justify-center min-h-[220px] group"
            >
              <Plus className="h-12 w-12 text-gray-500 group-hover:text-gray-300 mb-3 transition-colors duration-300" strokeWidth={1.5} />
              <p className="text-gray-400 text-base font-medium group-hover:text-gray-200 transition-colors duration-300">
                Add Task
              </p>
            </li>
          </ul>
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={authOpen}
        mode={authMode}
        onClose={() => setAuthOpen(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}