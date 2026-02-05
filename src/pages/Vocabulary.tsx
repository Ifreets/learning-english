
import React, { useState } from 'react';
import { Word } from '../types';
import { getWordDetails } from '../services/geminiService';

interface VocabularyProps {
  words: Word[];
  onAddWord: (word: Word) => void;
  onUpdateStatus: (id: string, status: 'Learning' | 'Mastered') => void;
  onDelete: (id: string) => void;
}

const Vocabulary: React.FC<VocabularyProps> = ({ words, onAddWord, onUpdateStatus, onDelete }) => {
  const [newWord, setNewWord] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord.trim()) return;

    setLoading(true);
    try {
      const details = await getWordDetails(newWord);
      onAddWord({
        id: Date.now().toString(),
        term: details.term,
        definition: details.definition,
        ipa: details.ipa,
        example: details.example,
        category: details.category,
        status: 'Learning',
        createdAt: Date.now(),
      });
      setNewWord('');
    } catch (err) {
      alert("Không thể phân tích từ này. Vui lòng thử lại!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Sổ tay từ vựng</h2>
          <p className="text-slate-500">Lưu trữ và ôn tập những từ mới bạn vừa học được.</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <form onSubmit={handleAdd} className="flex gap-2">
          <input
            type="text"
            value={newWord}
            onChange={(e) => setNewWord(e.target.value)}
            placeholder="Nhập từ mới (ví dụ: Serendipity)"
            className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !newWord.trim()}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition-colors flex items-center gap-2"
          >
            {loading ? <span className="animate-spin text-xl">⏳</span> : <span>➕</span>}
            Thêm & Phân tích
          </button>
        </form>
        {loading && <p className="text-xs text-indigo-500 mt-2 italic">AI đang phân tích phiên âm và ví dụ cho bạn...</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {words.length === 0 ? (
          <div className="col-span-full py-20 text-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
            <p className="text-slate-400">Bạn chưa có từ vựng nào. Hãy nhập từ đầu tiên!</p>
          </div>
        ) : (
          words.map((w) => (
            <div key={w.id} className={`p-5 rounded-2xl border bg-white shadow-sm transition-all hover:shadow-md relative group ${w.status === 'Mastered' ? 'border-green-100 opacity-75' : 'border-slate-100'}`}>
              <button 
                onClick={() => onDelete(w.id)}
                className="absolute top-2 right-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                🗑️
              </button>
              
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-xl font-bold text-slate-800">{w.term}</h3>
                  <span className="text-sm text-indigo-500 font-medium italic">{w.ipa}</span>
                </div>
                <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase ${
                  w.category === 'Verb' ? 'bg-blue-100 text-blue-600' :
                  w.category === 'Noun' ? 'bg-purple-100 text-purple-600' : 'bg-slate-100 text-slate-600'
                }`}>
                  {w.category}
                </span>
              </div>
              
              <p className="text-slate-700 font-medium mb-3">{w.definition}</p>
              
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 mb-4">
                <p className="text-xs text-slate-400 mb-1 uppercase tracking-tight font-semibold">Ví dụ:</p>
                <p className="text-sm text-slate-600 italic">"{w.example}"</p>
              </div>

              <button
                onClick={() => onUpdateStatus(w.id, w.status === 'Mastered' ? 'Learning' : 'Mastered')}
                className={`w-full py-2 rounded-lg text-sm font-semibold transition-all ${
                  w.status === 'Mastered'
                    ? 'bg-green-50 text-green-700 border border-green-200'
                    : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                }`}
              >
                {w.status === 'Mastered' ? '✅ Đã thuộc' : 'Mark as Mastered'}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Vocabulary;
