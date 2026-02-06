import React, { useState } from 'react';
import { useDailyStore } from '../../stores/useDailyStore';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Save } from 'lucide-react';

export const DailyLogPage: React.FC = () => {
    const { addLog } = useDailyStore();
    const [content, setContent] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = async () => {
        if (!content.trim()) return;
        setIsSaving(true);
        await addLog(content);
        setContent('');
        setIsSaving(false);
    };

    return (
        <div className="max-w-4xl mx-auto p-6 space-y-8 animate-fade-in">
            <div>
                <h1 className="text-3xl font-bold">Daily Log</h1>
                <p className="text-muted-foreground mt-2">Capture your learnings, thoughts, or progress.</p>
            </div>

            <Card>
                <CardContent className="pt-6">
                    <textarea
                        className="w-full h-64 bg-secondary/20 p-4 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
                        placeholder="Today I learned..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />
                    <div className="flex justify-end mt-4">
                        <Button onClick={handleSave} disabled={isSaving || !content.trim()}>
                            <Save className="w-4 h-4 mr-2" />
                            {isSaving ? 'Saving...' : 'Save Log'}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};
