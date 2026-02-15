import React from 'react';
import { Heart, Edit, Trash2 } from 'lucide-react';

const TaskCard = ({
  task,
  editingId,
  editText,
  editDesc,
  onStartEdit,
  onChangeEditText,
  onChangeEditDesc,
  onSaveEdit,
  onCancelEdit,
  onToggleComplete,   
  onToggleImportant,
  onDelete,
}) => {
  const isEditing = editingId === task.id;

  return (
    <li className="p-4 bg-gray-800 rounded-lg border border-gray-700 hover:border-blue-500 transition flex flex-col justify-between min-h-[220px]">
      {/* Title / Description or editor */}
      <div>
        {isEditing ? (
          <div className="space-y-2">
            <input
              type="text"
              value={editText}
              onChange={(e) => onChangeEditText(e.target.value)}
              className="w-full bg-gray-700 text-white p-2 rounded text-base font-semibold focus:outline-none focus:border-blue-500 border border-gray-600"
              placeholder="Task name"
              autoFocus
            />
            <textarea
              value={editDesc}
              onChange={(e) => onChangeEditDesc(e.target.value)}
              className="w-full bg-gray-700 text-white p-2 rounded text-sm focus:outline-none focus:border-blue-500 border border-gray-600 h-16 resize-none"
              placeholder="Task description"
            />
          </div>
        ) : (
          <div>
            <p className="text-lg font-bold text-gray-50 leading-snug break-words mb-2">
              {task.text}
            </p>
            {task.description && (
              <p className="text-sm text-gray-300 leading-relaxed break-words">
                {task.description}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Footer: status badge (clickable) + actions */}
      <div className="flex items-center gap-2 mt-4 justify-between">
        {/* CLICK TO TOGGLE */}
        <button
          onClick={() => onToggleComplete(task.id)}
          className={[
            'text-xs font-semibold px-3 py-1 rounded transition outline-none',
            task.completed
              ? 'bg-green-600 text-white hover:bg-green-700'
              : 'bg-red-600 text-white hover:bg-red-700',
          ].join(' ')}
          title="Toggle completed"
        >
          {task.completed ? 'Completed' : 'In Completed'}
        </button>

        <div className="flex items-center gap-2">
          {!isEditing ? (
            <>
              <button
                onClick={() => onToggleImportant(task.id)}
                className={`p-1.5 transition ${
                  task.important ? 'text-red-500' : 'text-gray-400 hover:text-red-400'
                }`}
                title="Important"
              >
                <Heart className="h-5 w-5" fill={task.important ? 'currentColor' : 'none'} />
              </button>

              <button
                onClick={() => onStartEdit(task.id, task.text, task.description)}
                className="text-blue-500 hover:text-blue-400 transition p-1.5"
                title="Edit"
              >
                <Edit className="h-5 w-5" />
              </button>

              <button
                onClick={() => onDelete(task.id)}
                className="text-red-500 hover:text-red-400 transition p-1.5"
                title="Delete"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={onSaveEdit}
                className="text-green-500 hover:text-green-400 text-sm font-medium transition"
              >
                Save
              </button>
              <button
                onClick={onCancelEdit}
                className="text-gray-400 hover:text-gray-300 text-sm font-medium transition"
              >
                Cancel
              </button>
            </>
          )}
        </div>
      </div>
    </li>
  );
};

export default TaskCard;