
import React, { useState, useEffect, useRef } from 'react';
import { StudySession } from '../types';

interface StudyTimerProps {
  onSaveSession: (session: StudySession) => void;
}

const StudyTimer: React.FC<StudyTimerProps> = ({ onSaveSession }) => {
  const [isActive, setIsActive] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [category, setCategory] = useState('General');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isActive) {
      timerRef.current = window.setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive]);

  const formatTime = (s: number) => {
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStop = () => {
    if (seconds > 0) {
      const newSession: StudySession = {
        id: Date.now().toString(),
        startTime: Date.now() - seconds * 1000,
        duration: seconds,
        category,
      };
      onSaveSession(newSession);
      alert(`Đã lưu phiên học: ${formatTime(seconds)}`);
    }
    setIsActive(false);
    setSeconds(0);
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8 py-12">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-800">Đồng hồ học tập</h2>
        <p className="text-slate-500">Tập trung hoàn toàn vào việc học của bạn.</p>
      </div>

      <div className="w-80 h-80 rounded-full border-8 border-indigo-100 flex flex-col items-center justify-center bg-white shadow-2xl relative">
        <div className={`absolute inset-0 rounded-full border-8 border-indigo-500 transition-all duration-1000 ${isActive ? 'opacity-100' : 'opacity-20'}`} style={{ clipPath: `inset(0 0 0 0)` }}></div>
        <span className="text-5xl font-mono font-bold text-slate-800">{formatTime(seconds)}</span>
        <span className="text-sm text-indigo-500 font-medium mt-2 uppercase tracking-widest">{category}</span>
      </div>

      <div className="w-full max-w-xs space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Chủ đề học</label>
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            disabled={isActive}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none disabled:opacity-50"
          >
            <option value="General">Chung</option>
            <option value="Vocabulary">Từ vựng</option>
            <option value="Grammar">Ngữ pháp</option>
            <option value="Listening">Luyện nghe</option>
            <option value="Speaking">Luyện nói</option>
          </select>
        </div>

        <div className="flex gap-4">
          {!isActive ? (
            <button
              onClick={() => setIsActive(true)}
              className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:bg-indigo-700 transition-all active:scale-95"
            >
              Bắt đầu học
            </button>
          ) : (
            <button
              onClick={() => setIsActive(false)}
              className="flex-1 bg-orange-500 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:bg-orange-600 transition-all"
            >
              Tạm dừng
            </button>
          )}
          <button
            onClick={handleStop}
            className="px-6 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold text-lg hover:bg-slate-200 transition-all"
          >
            Kết thúc
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudyTimer;
