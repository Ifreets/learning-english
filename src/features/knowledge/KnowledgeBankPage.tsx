import React, { useEffect, useState } from 'react';
import { useResourceStore } from '../../stores/useResourceStore';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Plus, Search, Tag, Code, FileText, Link as LinkIcon } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';

export const KnowledgeBankPage: React.FC = () => {
    const { resources, addResource } = useResourceStore();
    const [isCreating, setIsCreating] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    // Form State
    const [type, setType] = useState('VOCAB');
    const [content, setContent] = useState('');
    const [note, setNote] = useState('');
    const [tags, setTags] = useState('');

    const handleCreated = async () => {
        if (!content) return;
        await addResource(type, content, note, tags);
        setIsCreating(false);
        setContent('');
        setNote('');
        setTags('');
    };

    const filteredResources = resources.filter(r =>
        r.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.tags?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getIcon = (type: string) => {
        switch (type) {
            case 'CODE': return <Code className="w-4 h-4" />;
            case 'LINK': return <LinkIcon className="w-4 h-4" />;
            default: return <FileText className="w-4 h-4" />;
        }
    };

    return (
        <div className="space-y-6 animate-fade-in p-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Knowledge Bank</h1>
                    <p className="text-muted-foreground mt-2">Your personal wiki of snippets, words, and ideas.</p>
                </div>
                <Button onClick={() => setIsCreating(true)}><Plus className="w-4 h-4 mr-2" /> Add Item</Button>
            </div>

            <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <input
                    className="w-full bg-secondary/20 border border-input rounded-md pl-10 pr-4 py-2"
                    placeholder="Search your knowledge..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {isCreating && (
                <Card className="border-primary/50">
                    <CardHeader><CardTitle>Add New Item</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <select
                            className="w-full bg-background border border-input rounded-md p-2"
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                        >
                            <option value="VOCAB">Vocabulary</option>
                            <option value="CODE">Code Snippet</option>
                            <option value="IDEA">Idea/Note</option>
                            <option value="LINK">Link/Resource</option>
                        </select>
                        <input
                            className="w-full bg-background border border-input rounded-md p-2"
                            placeholder="Content (Word, URL, Snippet)"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                        <textarea
                            className="w-full bg-background border border-input rounded-md p-2"
                            placeholder="Notes / Definition"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                        />
                        <input
                            className="w-full bg-background border border-input rounded-md p-2"
                            placeholder="Tags (comma separated)"
                            value={tags}
                            onChange={(e) => setTags(e.target.value)}
                        />
                        <div className="flex justify-end gap-2">
                            <Button variant="ghost" onClick={() => setIsCreating(false)}>Cancel</Button>
                            <Button onClick={handleCreated}>Save Item</Button>
                        </div>
                    </CardContent>
                </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredResources.map(res => (
                    <Card key={res.id} className="hover:shadow-md transition-all">
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-start">
                                <Badge variant={res.type === 'CODE' ? 'secondary' : 'default'} className="mb-2">
                                    <span className="flex items-center gap-1">{getIcon(res.type)} {res.type}</span>
                                </Badge>
                            </div>
                            <CardTitle className="text-lg font-medium">{res.content}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-3">{res.note}</p>
                            {res.tags && (
                                <div className="flex flex-wrap gap-1">
                                    {res.tags.split(',').map(tag => (
                                        <span key={tag} className="text-xs bg-secondary px-2 py-1 rounded-full text-secondary-foreground">
                                            #{tag.trim()}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};
