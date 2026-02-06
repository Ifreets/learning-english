import React, { useEffect, useState } from 'react';
import { useTrackStore } from '../../stores/useTrackStore';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Plus, BookOpen, ExternalLink } from 'lucide-react';

export const TracksPage: React.FC = () => {
    const { tracks, fetchTracks, createTrack } = useTrackStore();
    const [isCreating, setIsCreating] = useState(false);
    const [newTrackTitle, setNewTrackTitle] = useState('');

    useEffect(() => {
        fetchTracks();
    }, [fetchTracks]);

    const handleCreate = async () => {
        if (!newTrackTitle.trim()) return;
        await createTrack(newTrackTitle);
        setNewTrackTitle('');
        setIsCreating(false);
    };

    return (
        <div className="space-y-8 animate-fade-in p-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
                        My Learning Tracks
                    </h1>
                    <p className="text-muted-foreground mt-2">
                        Select a subject to focus on today.
                    </p>
                </div>
                <Button onClick={() => setIsCreating(!isCreating)}>
                    <Plus className="w-4 h-4 mr-2" /> New Track
                </Button>
            </div>

            {isCreating && (
                <Card className="bg-secondary/20 border-primary/20">
                    <CardContent className="pt-6 flex gap-4">
                        <input
                            type="text"
                            placeholder="e.g. React Mastery, English B2, Reading List..."
                            className="flex-1 bg-background border border-input rounded-md px-3 py-2"
                            value={newTrackTitle}
                            onChange={(e) => setNewTrackTitle(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
                        />
                        <Button onClick={handleCreate}>Create</Button>
                    </CardContent>
                </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tracks.map((track) => (
                    <Card key={track.id} className="hover:border-primary/50 transition-colors cursor-pointer group">
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                                    <BookOpen className="w-6 h-6 text-primary" />
                                </div>
                                <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <CardTitle className="mt-4">{track.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">
                                {track.description || 'No description provided.'}
                            </p>
                            {/* Placeholder for stats like "5 logs", "Last active today" */}
                        </CardContent>
                    </Card>
                ))}

                {tracks.length === 0 && !isCreating && (
                    <div className="col-span-full text-center py-12 text-muted-foreground border-2 border-dashed border-muted rounded-xl">
                        <p>No tracks yet. Create one to get started!</p>
                    </div>
                )}
            </div>
        </div>
    );
};
