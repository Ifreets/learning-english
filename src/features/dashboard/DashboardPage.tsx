import React from 'react';
import { useUserStore } from '../../stores/useUserStore';
import { useDailyStore } from '../../stores/useDailyStore';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Progress } from '../../components/ui/Progress';
import { Button } from '../../components/ui/Button';
import { Flame, Headphones, Mic, Book, ArrowRight } from 'lucide-react';

const DashboardPage: React.FC = () => {
    const { user } = useUserStore();
    const { todaySession } = useDailyStore();

    const listeningProgress = (todaySession.listeningMinutes / user.goals.dailyTime) * 100;
    // Assuming speaking goal is roughly 20% of total time or fixed 10 mins
    const speakingProgress = (todaySession.speakingMinutes / 10) * 100;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Welcome & Streak Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">
                        Welcome back, {user.name}!
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">
                        Ready to continue your English mastery journey?
                    </p>
                </div>

                <div className="flex items-center gap-2 bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 px-4 py-2 rounded-full border border-orange-200 dark:border-orange-800">
                    <Flame className={`fill-orange-500 ${user.streak > 0 ? 'animate-pulse' : ''}`} size={20} />
                    <span className="font-bold">{user.streak} Day Streak</span>
                </div>
            </div>

            {/* Daily Progress Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-indigo-100 dark:border-indigo-900/50">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-slate-500">Listening Time</CardTitle>
                        <Headphones size={18} className="text-indigo-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{todaySession.listeningMinutes}m</div>
                        <Progress value={listeningProgress} className="mt-3 h-2" indicatorColor="bg-indigo-500" />
                        <p className="text-xs text-slate-400 mt-2">Target: {user.goals.dailyTime} mins</p>
                    </CardContent>
                </Card>

                <Card className="border-emerald-100 dark:border-emerald-900/50">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-slate-500">Speaking Time</CardTitle>
                        <Mic size={18} className="text-emerald-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{todaySession.speakingMinutes}m</div>
                        <Progress value={speakingProgress} className="mt-3 h-2" indicatorColor="bg-emerald-500" />
                        <p className="text-xs text-slate-400 mt-2">Target: 10 mins</p>
                    </CardContent>
                </Card>

                <Card className="border-rose-100 dark:border-rose-900/50">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-slate-500">Words Learned</CardTitle>
                        <Book size={18} className="text-rose-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{todaySession.wordsLearned}</div>
                        <p className="text-xs text-slate-400 mt-2">+3 from yesterday</p>
                    </CardContent>
                </Card>
            </div>

            {/* Today's Focus CTA */}
            <Card className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white border-none shadow-xl overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />

                <CardHeader>
                    <CardTitle className="text-2xl">Today's Mission: Week 1, Day 3</CardTitle>
                    <p className="text-indigo-200">Focus: Active Listening & Shadowing</p>
                </CardHeader>

                <CardContent>
                    <div className="flex flex-col md:flex-row gap-4 mt-2">
                        <Button variant="secondary" className="gap-2 w-full md:w-auto text-indigo-900 bg-white hover:bg-slate-100">
                            <Headphones size={18} /> Start Listening Session
                        </Button>
                        <Button variant="glass" className="gap-2 w-full md:w-auto">
                            View Full Roadmap <ArrowRight size={18} />
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default DashboardPage;
