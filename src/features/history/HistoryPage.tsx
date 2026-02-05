import React from 'react';
import { useDailyStore } from '../../stores/useDailyStore';
import { Card, CardContent } from '../../components/ui/Card';
import { Calendar, Clock, Book } from 'lucide-react';

const HistoryPage: React.FC = () => {
    const { history } = useDailyStore();

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Study History</h1>

            {history.length === 0 ? (
                <Card className="bg-slate-50 border-dashed border-2">
                    <CardContent className="flex flex-col items-center justify-center py-12 text-slate-500">
                        <Calendar size={48} className="mb-4 opacity-20" />
                        <p>No history yet. Complete your first session today!</p>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-4">
                    {history.map((session, idx) => (
                        <Card key={idx} className="hover:border-indigo-200 transition-colors">
                            <CardContent className="p-4 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold">
                                        {new Date(session.date).getDate()}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold">{new Date(session.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</h3>
                                        <div className="flex gap-4 text-sm text-slate-500 mt-1">
                                            <span className="flex items-center gap-1"><Clock size={14} /> {session.listeningMinutes + session.speakingMinutes} mins</span>
                                            <span className="flex items-center gap-1"><Book size={14} /> {session.wordsLearned} words</span>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default HistoryPage;
