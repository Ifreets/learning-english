
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Task, Word, StudySession } from '../types';

interface DashboardProps {
  tasks: Task[];
  words: Word[];
  sessions: StudySession[];
}

const Dashboard: React.FC<DashboardProps> = ({ tasks, words, sessions }) => {
  const completedTasks = tasks.filter(t => t.isCompleted).length;
  const masteredWords = words.filter(w => w.status === 'Mastered').length;
  
  const totalSeconds = sessions.reduce((acc, s) => acc + s.duration, 0);
  const totalHours = (totalSeconds / 3600).toFixed(1);

  // Group sessions by day for the chart
  const last7Days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split('T')[0];
  }).reverse();

  const chartData = last7Days.map(date => {
    const daySessions = sessions.filter(s => new Date(s.startTime).toISOString().split('T')[0] === date);
    const mins = daySessions.reduce((acc, s) => acc + s.duration, 0) / 60;
    const label = new Date(date).toLocaleDateString('vi-VN', { weekday: 'short' });
    return { name: label, min: Math.round(mins) };
  });

  // Calendar logic (Simple grid for the current month)
  const now = new Date();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const studiedDays = new Set(sessions.map(s => new Date(s.startTime).getDate()));

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-800">Chào mừng trở lại! 👋</h2>
        <p className="text-slate-500">Tiếp tục hành trình chinh phục tiếng Anh của bạn hôm nay.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <p className="text-sm text-slate-500">Nhiệm vụ xong</p>
          <p className="text-2xl font-bold mt-1">{completedTasks}/{tasks.length}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <p className="text-sm text-slate-500">Tổng giờ học</p>
          <p className="text-2xl font-bold mt-1 text-indigo-600">{totalHours}h</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <p className="text-sm text-slate-500">Từ vựng đã thuộc</p>
          <p className="text-2xl font-bold mt-1 text-green-600">{masteredWords}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <p className="text-sm text-slate-500">Phiên học</p>
          <p className="text-2xl font-bold mt-1 text-orange-600">{sessions.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-semibold text-slate-800 mb-4">Thời gian học gần đây (phút)</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="min" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-semibold text-slate-800 mb-4">Lịch học tháng {now.getMonth() + 1}</h3>
          <div className="grid grid-cols-7 gap-2">
            {['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].map(d => (
              <div key={d} className="text-[10px] font-bold text-slate-400 text-center">{d}</div>
            ))}
            {[...Array(daysInMonth)].map((_, i) => {
              const day = i + 1;
              const hasStudied = studiedDays.has(day);
              const isToday = now.getDate() === day;
              return (
                <div 
                  key={day} 
                  className={`aspect-square flex items-center justify-center rounded-lg text-sm transition-all
                    ${hasStudied ? 'bg-indigo-500 text-white font-bold shadow-sm' : 'bg-slate-50 text-slate-400'}
                    ${isToday ? 'ring-2 ring-indigo-300 ring-offset-1' : ''}
                  `}
                >
                  {day}
                </div>
              );
            })}
          </div>
          <div className="mt-6 space-y-2">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <div className="w-3 h-3 bg-indigo-500 rounded"></div>
              <span>Ngày đã học</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <div className="w-3 h-3 bg-slate-50 rounded border border-slate-200"></div>
              <span>Ngày chưa học</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
