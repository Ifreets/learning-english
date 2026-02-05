import React from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { CheckCircle, Play, Mic, FileText } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useDailyStore } from '../../stores/useDailyStore';

const PracticePage: React.FC = () => {
    const { updateListeningTime, updateSpeakingTime } = useDailyStore();

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold">Daily Practice Session</h1>
                <p className="text-slate-500 mt-2">Complete these 3 modules to keep your streak!</p>
            </div>

            {/* Module A: Listening */}
            <Card className="overflow-hidden border-none shadow-lg ring-1 ring-slate-200 dark:ring-slate-800">
                <div className="bg-indigo-600 p-4 text-white flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className="bg-white/20 p-2 rounded-lg"><Play size={20} /></div>
                        <h2 className="font-bold text-lg">Part 1: Active Listening</h2>
                    </div>
                    <span className="text-indigo-100 text-sm">30-40 mins</span>
                </div>
                <CardContent className="p-6">
                    <div className="aspect-video bg-slate-900 rounded-xl flex items-center justify-center mb-6 relative group cursor-pointer">
                        <Play size={48} className="text-white opacity-80 group-hover:scale-110 transition-transform" />
                        <p className="absolute bottom-4 text-slate-300 text-sm">Video Payload Placeholder</p>
                    </div>

                    <div className="space-y-2">
                        <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 cursor-pointer">
                            <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                            <span>Watch without subtitles</span>
                        </label>
                        <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 cursor-pointer">
                            <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                            <span>Watch with English subtitles</span>
                        </label>
                        <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 cursor-pointer">
                            <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                            <span>Review key vocabulary</span>
                        </label>
                    </div>

                    <div className="mt-6 flex justify-end">
                        <Button onClick={() => updateListeningTime(30)} className="bg-indigo-600 hover:bg-indigo-700">Complete Listening (+30m)</Button>
                    </div>
                </CardContent>
            </Card>

            {/* Module B: Speaking */}
            <Card className="overflow-hidden border-none shadow-lg ring-1 ring-slate-200 dark:ring-slate-800">
                <div className="bg-emerald-600 p-4 text-white flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className="bg-white/20 p-2 rounded-lg"><Mic size={20} /></div>
                        <h2 className="font-bold text-lg">Part 2: Speaking & Shadowing</h2>
                    </div>
                    <span className="text-emerald-100 text-sm">5-10 mins</span>
                </div>
                <CardContent className="p-6 bg-slate-50/50">
                    <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-300 rounded-2xl bg-white">
                        <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-4 cursor-pointer hover:bg-red-200 transition-colors">
                            <Mic size={32} />
                        </div>
                        <h3 className="font-medium text-slate-900">Record your summary</h3>
                        <p className="text-sm text-slate-500 text-center mt-1 max-w-xs">
                            Talk about the video you just watched for 2 minutes. Focus on pronunciation.
                        </p>
                    </div>
                    <div className="mt-6 flex justify-end">
                        <Button onClick={() => updateSpeakingTime(10)} className="bg-emerald-600 hover:bg-emerald-700">Complete Speaking (+10m)</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default PracticePage;
