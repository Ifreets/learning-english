import React from 'react';
import { LayoutDashboard, Book, FolderOpen, History, Settings, LogOut, FileText } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useUserStore } from '../../stores/useUserStore';

interface SidebarProps {
    currentView: string;
    onViewChange: (view: any) => void;
    className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, className }) => {
    const { user } = useUserStore();

    const navItems = [
        { id: 'Tracks', label: 'My Tracks', icon: LayoutDashboard },
        { id: 'DailyLog', label: 'Daily Log', icon: FileText },
        { id: 'Resources', label: 'Knowledge Bank', icon: FolderOpen },
        { id: 'History', label: 'History', icon: History },
    ];

    return (
        <div className={cn("flex flex-col h-full bg-card border-r border-border", className)}>
            <div className="p-6">
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20">
                        L
                    </div>
                    <div>
                        <h1 className="font-bold text-lg tracking-tight">Learning OS</h1>
                        <p className="text-xs text-muted-foreground">Personal Knowledge Base</p>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="space-y-1">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2">
                            Menu
                        </p>
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => onViewChange(item.id)}
                                className={cn(
                                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                                    currentView === item.id
                                        ? "bg-primary/10 text-primary border border-primary/20 shadow-sm"
                                        : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                                )}
                            >
                                <item.icon className={cn("w-4 h-4", currentView === item.id ? "text-primary" : "text-muted-foreground")} />
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-auto p-6 border-t border-border bg-secondary/20">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-white text-xs font-bold">
                        {user?.name?.[0] || 'U'}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{user?.name || 'User'}</p>
                        <p className="text-xs text-muted-foreground truncate">Self-Learner</p>
                    </div>
                    <button className="text-muted-foreground hover:text-destructive transition-colors">
                        <LogOut className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};
