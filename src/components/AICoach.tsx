
import React, { useState } from 'react';
import { explainGrammar } from '../services/geminiService';

const AICoach: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResponse(null);
    try {
      const result = await explainGrammar(query);
      setResponse(result);
    } catch (err) {
      setResponse("Có lỗi xảy ra, vui lòng thử lại sau.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Gia sư AI 24/7 🤖</h2>
          <p className="opacity-90 max-w-lg">
            Hỏi AI về ngữ pháp, yêu cầu đặt câu, hoặc giải thích những đoạn tiếng Anh khó hiểu. 
            Phù hợp cho người mới bắt đầu.
          </p>
        </div>
        <div className="absolute top-0 right-0 p-4 opacity-10 text-8xl">💬</div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <form onSubmit={handleAsk} className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ví dụ: Cách dùng thì Hiện tại hoàn thành đơn giản nhất"
            className="flex-1 px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg shadow-inner bg-slate-50"
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="bg-indigo-600 text-white px-8 py-4 rounded-xl hover:bg-indigo-700 disabled:opacity-50 font-bold shadow-lg transition-transform active:scale-95"
          >
            {loading ? 'Đang giải thích...' : 'Hỏi AI'}
          </button>
        </form>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center py-20 animate-pulse">
          <div className="text-4xl mb-4">🧠</div>
          <p className="text-slate-500 font-medium italic">Đang suy nghĩ câu trả lời dễ hiểu nhất cho bạn...</p>
        </div>
      )}

      {response && (
        <div className="bg-white p-8 rounded-2xl border border-indigo-100 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-2 mb-6 border-b border-slate-50 pb-4">
             <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">A</div>
             <h3 className="font-bold text-slate-800">Giải thích từ Gemini Coach:</h3>
          </div>
          <div className="prose prose-slate max-w-none prose-p:leading-relaxed prose-li:my-1 text-slate-700 whitespace-pre-line">
            {response}
          </div>
          <div className="mt-8 pt-6 border-t border-slate-50">
            <p className="text-sm text-slate-400 italic">Bạn muốn luyện tập thêm bài tập về phần này không?</p>
            <button 
                onClick={() => setQuery(`Tạo 3 bài tập về ${query}`)}
                className="mt-2 text-indigo-600 font-semibold hover:underline"
            >
                🎯 Tạo bài tập thực hành ngay
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button onClick={() => setQuery("Sự khác nhau giữa a, an và the")} className="p-4 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 text-left text-sm font-medium text-slate-600">
           "Sự khác nhau giữa a, an và the"
        </button>
        <button onClick={() => setQuery("Cách chào hỏi tự nhiên trong tiếng Anh")} className="p-4 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 text-left text-sm font-medium text-slate-600">
           "Cách chào hỏi tự nhiên trong tiếng Anh"
        </button>
        <button onClick={() => setQuery("Gợi ý 5 câu giao tiếp khi đi nhà hàng")} className="p-4 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 text-left text-sm font-medium text-slate-600">
           "Gợi ý 5 câu giao tiếp khi đi nhà hàng"
        </button>
      </div>
    </div>
  );
};

export default AICoach;
