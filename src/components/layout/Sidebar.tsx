import React from 'react';
import { LayoutDashboard, Map, BookOpen, Clock, BarChart3, Settings, LogOut } from 'lucide-react';
import { cn } from '../../lib/utils';
import { ViewType } from '../../types';

interface SidebarProps {
    currentView: ViewType;
    setView: (view: ViewType) => void;
    className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, className }) => {
    const menuItems: { id: ViewType; label: string; icon: React.ReactNode }[] = [
        { id: 'Dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
        { id: 'Planner', label: 'Roadmap', icon: <Map size={20} /> },
        { id: 'Vocabulary', label: 'Vocabulary', icon: <BookOpen size={20} /> },
        { id: 'Timer', label: 'Practice', icon: <Clock size={20} /> },
        { id: 'History', label: 'Progress', icon: <BarChart3 size={20} /> },
    ];

    return (
        <aside className={cn("hidden md:flex flex-col w-64 h-screen bg-slate-900 text-slate-300 fixed left-0 top-0 border-r border-slate-800", className)}>
            <div className="p-6">
                <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                    <span className="bg-indigo-600 p-1 rounded-lg">🚀</span> Roadmapper
                </h1>
                <p className="text-xs text-slate-500 mt-2 uppercase tracking-wider">English Mastery</p>
            </div>

            <nav className="flex-1 px-4 space-y-2 mt-4">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setView(item.id)}
                        className={cn(
                            "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                            currentView === item.id
                                ? "bg-indigo-600/10 text-indigo-400 font-medium shadow-sm border border-indigo-600/20"
                                : "hover:bg-slate-800 hover:text-slate-100"
                        )}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </button>
                ))}
            </nav>

            <div className="p-4 mt-auto border-t border-slate-800">
                <button className="flex items-center gap-3 px-4 py-3 w-full text-slate-400 hover:text-white transition-colors">
                    <Settings size={20} />
                    <span>Settings</span>
                </button>
                <div className="flex items-center gap-3 px-4 py-3 mt-1">
                    <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs text-white">
                        DN
                    </div>
                    <div className="flex-1">
                        <p className="text-sm font-medium text-white">Dev Nguyen</p>
                        <p className="text-xs text-slate-500">Level 5</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
