import React, { useState } from 'react';
import { useVocabularyStore } from '../../stores/useVocabularyStore';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Search, Plus, Volume2, Trash2 } from 'lucide-react';
import { VocabularyWord } from '../../types';

const VocabularyPage: React.FC = () => {
    const { words, addWord, removeWord } = useVocabularyStore();
    const [searchTerm, setSearchTerm] = useState('');

    // Quick Mock Add (In real app, stick in a Modal/Dialog)
    const handleMockAdd = () => {
        const newWord: VocabularyWord = {
            id: Date.now().toString(),
            term: 'Epiphany',
            definition: 'A moment of sudden and great revelation or realization.',
            tags: ['Daily', 'Abstract'],
            masteryLevel: 0
        };
        addWord(newWord);
    };

    const filteredWords = words.filter(w => w.term.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-2.5 text-slate-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search your vocabulary bank..."
                        className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>
                <Button onClick={handleMockAdd} className="gap-2">
                    <Plus size={18} /> Add New Word
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredWords.length === 0 ? (
                    <div className="col-span-full text-center py-12 text-slate-500">
                        No words found. Start adding some!
                    </div>
                ) : (
                    filteredWords.map((word) => (
                        <Card key={word.id} className="group hover:border-indigo-200 transition-colors">
                            <div className="p-5">
                                <div className="flex justify-between items-start">
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{word.term}</h3>
                                    <button onClick={() => removeWord(word.id)} className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                                <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm leading-relaxed">
                                    {word.definition}
                                </p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {word.tags.map(tag => (
                                        <Badge key={tag} variant="secondary" className="bg-slate-100 text-slate-600">{tag}</Badge>
                                    ))}
                                </div>
                                <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center bg-slate-50/50 -mx-5 -mb-5 px-5 py-3">
                                    <span className="text-xs text-slate-400">Mastery: {word.masteryLevel}/5</span>
                                    <button className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-full">
                                        <Volume2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
};

export default VocabularyPage;
