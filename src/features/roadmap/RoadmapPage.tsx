import React, { useState } from 'react';
import { useRoadmapStore } from '../../stores/useRoadmapStore';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { CheckCircle2, Lock, ChevronDown, ChevronRight, PlayCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

const RoadmapPage: React.FC = () => {
    const { weeks, unlockNextWeek } = useRoadmapStore();
    const [expandedWeek, setExpandedWeek] = useState<number | null>(1); // Default to week 1

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Your Learning Path</h1>
                <Button variant="outline" size="sm">Download PDF</Button>
            </div>

            <div className="space-y-4">
                {weeks.map((week) => {
                    const isExpanded = expandedWeek === week.weekNumber;
                    const isLocked = !week.isUnlocked;

                    return (
                        <Card key={week.weekNumber} className={cn("overflow-hidden transition-all duration-300", isLocked && "opacity-60 bg-slate-50 dark:bg-slate-900/50")}>
                            {/* Week Header */}
                            <div
                                className={cn("p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors", isLocked && "cursor-not-allowed")}
                                onClick={() => !isLocked && setExpandedWeek(isExpanded ? null : week.weekNumber)}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={cn(
                                        "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm",
                                        isLocked ? "bg-slate-200 text-slate-500" : "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-400"
                                    )}>
                                        {isLocked ? <Lock size={16} /> : week.weekNumber}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg">Week {week.weekNumber}: {week.theme}</h3>
                                        <p className="text-sm text-slate-500">{week.goals.length} Goals • 7 Days</p>
                                    </div>
                                </div>
                                {!isLocked && (isExpanded ? <ChevronDown className="text-slate-400" /> : <ChevronRight className="text-slate-400" />)}
                            </div>

                            {/* Week Content (Accordion) */}
                            {isExpanded && !isLocked && (
                                <div className="border-t border-slate-100 dark:border-slate-800 p-4 bg-slate-50/50 dark:bg-slate-900/20">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {week.days.map((day) => (
                                            <div key={day.dayNumber} className={cn(
                                                "p-3 rounded-lg border flex items-center justify-between",
                                                day.isCompleted
                                                    ? "bg-emerald-50 border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-900"
                                                    : day.status === 'locked'
                                                        ? "bg-slate-100 border-slate-200 text-slate-400"
                                                        : "bg-white border-slate-200 hover:border-indigo-300 shadow-sm"
                                            )}>
                                                <div className="flex items-center gap-3">
                                                    <div className={cn("w-2 h-2 rounded-full", day.isCompleted ? "bg-emerald-500" : day.status === 'active' ? "bg-indigo-500" : "bg-slate-300")} />
                                                    <span className="font-medium">Day {day.dayNumber}:</span>
                                                    <span className="text-sm text-slate-600 dark:text-slate-400">{day.tasks.length} tasks</span>
                                                </div>
                                                {day.status === 'active' && (
                                                    <Button size="sm" className="h-8 gap-1.5" variant="default">
                                                        Start <PlayCircle size={14} />
                                                    </Button>
                                                )}
                                                {day.isCompleted && <CheckCircle2 className="text-emerald-500" size={18} />}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </Card>
                    );
                })}
            </div>
        </div>
    );
};

export default RoadmapPage;
