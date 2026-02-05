
import React from 'react';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems: { id: ViewType; icon: string; label: string }[] = [
    { id: 'Dashboard', icon: '📊', label: 'Tổng quan' },
    { id: 'Planner', icon: '📅', label: 'Lộ trình' },
    { id: 'Vocabulary', icon: '📔', label: 'Từ vựng' },
    { id: 'Timer', icon: '⏱️', label: 'Bấm giờ học' },
    { id: 'History', icon: '📜', label: 'Lịch sử học' },
  ];

  return (
    <div className="w-64 bg-white h-full border-r border-slate-200 flex flex-col fixed left-0 top-0 z-40">
      <div className="p-6 border-b border-slate-100">
        <h1 className="text-xl font-bold text-indigo-600 flex items-center gap-2">
          <span className="text-2xl">🌟</span> English Road
        </h1>
        <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">Self-Study Buddy</p>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              currentView === item.id
                ? 'bg-indigo-50 text-indigo-700 font-medium'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-4 text-white shadow-lg">
          <p className="text-xs font-medium opacity-80">Cố gắng lên!</p>
          <div className="mt-2 flex items-end gap-1">
            <span className="text-xs opacity-80 pb-1 italic">"Practice makes perfect"</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
