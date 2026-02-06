import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// --- Tracks API ---
app.get('/api/tracks', async (req, res) => {
    try {
        const tracks = await prisma.track.findMany({
            include: { logs: true, resources: true },
            orderBy: { createdAt: 'desc' }
        });
        res.json(tracks);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch tracks' });
    }
});

app.post('/api/tracks', async (req, res) => {
    const { title, description, icon } = req.body;
    try {
        const track = await prisma.track.create({
            data: { title, description, icon }
        });
        res.json(track);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create track' });
    }
});

// --- Logs API ---
app.post('/api/logs', async (req, res) => {
    const { content, mood, duration, trackId } = req.body;
    try {
        const log = await prisma.dailyLog.create({
            data: { content, mood, duration, trackId }
        });
        res.json(log);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create log' });
    }
});

// --- Resources API ---
app.post('/api/resources', async (req, res) => {
    const { type, content, note, tags, trackId } = req.body;
    try {
        const resource = await prisma.resource.create({
            data: { type, content, note, tags, trackId }
        });
        res.json(resource);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create resource' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
