import React from 'react';
import { ClipboardList, ChevronRight, CheckCheck, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Sidebar({ currentFilter = 'all', onFilter }) {
  const { user, logout } = useAuth();
  const item = (key) =>
    ['flex items-center w-full text-left px-3 py-2 rounded transition',
     currentFilter === key ? 'bg-gray-700 text-white border border-gray-600' : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    ].join(' ');
  const initials = (user?.name || 'U').slice(0,1).toUpperCase();

  return (
    <div className="w-56 bg-gray-800 h-full p-4 flex flex-col rounded-lg">
      {/* Profile (top) */}
      <div className="mb-3">
        <div className="flex items-center mb-2">
          <div className="w-8 h-8 bg-gray-600 rounded-full mr-2 grid place-items-center">
            <span className="text-white text-sm">{initials}</span>
          </div>
          <div>
            <p className="text-white text-sm font-bold line-clamp-1">{user?.name}</p>
            <p className="text-gray-400 text-xs line-clamp-1">{user?.email}</p>
          </div>
        </div>
        <hr className="border-gray-600" />
      </div>

      {/* Filters centered */}
      <div className="flex-1 flex items-center">
        <ul className="space-y-2 w-full">
          <li><button onClick={() => onFilter('all')} className={item('all')}><ClipboardList className="mr-2 h-4 w-4" /> All tasks</button></li>
          <li><button onClick={() => onFilter('important')} className={item('important')}><ChevronRight className="mr-2 h-4 w-4" /> Important tasks</button></li>
          <li><button onClick={() => onFilter('completed')} className={item('completed')}><CheckCheck className="mr-2 h-4 w-4" /> Completed tasks</button></li>
          <li><button onClick={() => onFilter('incompleted')} className={item('incompleted')}><EyeOff className="mr-2 h-4 w-4" /> Incompleted tasks</button></li>
        </ul>
      </div>

      {/* Log Out (bottom) */}
      <div className="pt-3">
        <button onClick={logout} className="w-full text-center text-white bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded transition">
          Log Out
        </button>
      </div>
    </div>
  );
}