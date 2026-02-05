
import React from 'react';
import { StudySession } from '../types';

interface HistoryProps {
  sessions: StudySession[];
  onDelete: (id: string) => void;
}

const History: React.FC<HistoryProps> = ({ sessions, onDelete }) => {
  const formatDuration = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return mins > 0 ? `${mins} phút ${secs} giây` : `${secs} giây`;
  };

  const formatDate = (ts: number) => {
    return new Date(ts).toLocaleDateString('vi-VN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-800">Nhật ký học tập</h2>
        <p className="text-slate-500">Nhìn lại những nỗ lực bạn đã bỏ ra.</p>
      </header>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {sessions.length === 0 ? (
          <div className="p-20 text-center text-slate-400">
            <p>Chưa có dữ liệu học tập. Hãy bắt đầu phiên học đầu tiên!</p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Thời gian</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Chủ đề</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Thời lượng</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[...sessions].reverse().map((s) => (
                <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-slate-600">{formatDate(s.startTime)}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-md uppercase">
                      {s.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-800">{formatDuration(s.duration)}</td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => onDelete(s.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default History;
