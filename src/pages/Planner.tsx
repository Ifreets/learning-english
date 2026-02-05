
import React, { useState } from 'react';
import { Task } from '../types';

interface PlannerProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onAddTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
}

const Planner: React.FC<PlannerProps> = ({ tasks, onToggleTask, onAddTask, onDeleteTask }) => {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Task['category']>('Grammar');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTask({
      id: Date.now().toString(),
      title,
      category,
      isCompleted: false,
      priority: 'Medium'
    });
    setTitle('');
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Lộ trình học tập</h2>
          <p className="text-slate-500">Đặt ra các mục tiêu nhỏ mỗi ngày để duy trì thói quen.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition-colors shadow-sm font-medium flex items-center gap-2"
        >
          {showForm ? 'Đóng' : '➕ Thêm việc'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-md">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nội dung học</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ví dụ: Ôn tập 5 từ vựng mới"
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phân loại</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Task['category'])}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200"
                >
                  <option value="Grammar">Ngữ pháp</option>
                  <option value="Vocabulary">Từ vựng</option>
                  <option value="Listening">Luyện nghe</option>
                  <option value="Speaking">Luyện nói</option>
                  <option value="Reading">Luyện đọc</option>
                </select>
              </div>
            </div>
            <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg font-bold">Lưu kế hoạch</button>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="divide-y divide-slate-100">
          {tasks.length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              <p>Hôm nay chưa có nhiệm vụ nào. Thêm mới nhé!</p>
            </div>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className="p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors group">
                <button
                  onClick={() => onToggleTask(task.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                    task.isCompleted ? 'bg-green-500 border-green-500 text-white' : 'border-slate-300 text-transparent'
                  }`}
                >
                  ✓
                </button>
                <div className="flex-1">
                  <h4 className={`font-medium ${task.isCompleted ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                    {task.title}
                  </h4>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase mt-1 inline-block ${
                    task.category === 'Grammar' ? 'bg-orange-100 text-orange-600' :
                    task.category === 'Vocabulary' ? 'bg-blue-100 text-blue-600' :
                    task.category === 'Speaking' ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {task.category}
                  </span>
                </div>
                <button
                  onClick={() => onDeleteTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-all p-2"
                >
                  🗑️
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Planner;
