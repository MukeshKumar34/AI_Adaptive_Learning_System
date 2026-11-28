import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import adaptiveRoutes from './routes/adaptiveRoutes.js';
import graphRoutes from './routes/graphRoutes.js';
import antiCheatRoutes from './routes/antiCheatRoutes.js';
import workflowRoutes from './routes/workflowRoutes.js';
import authRoutes from './routes/authRoutes.js';
import { KnowledgeGraphService } from './services/knowledgeGraphService.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/workflow', workflowRoutes);
app.use('/api/adaptive', adaptiveRoutes);
app.use('/api/graph', graphRoutes);
app.use('/api/anti-cheat', antiCheatRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    service: 'AI Adaptive Learning Backend Engine',
    workflow: 'Full Adaptive Pipeline (Login -> Course -> Assessment -> Path -> Study -> Quiz -> Analyze -> Mastered?)',
  });
});

// Start Server and connect DB
const startServer = async () => {
  await connectDB();
  await KnowledgeGraphService.seedInitialGraph();

  app.listen(PORT, () => {
    console.log(`===================================================`);
    console.log(`🚀 AI Adaptive Learning Engine running on port ${PORT}`);
    console.log(`📚 Health Check: http://localhost:${PORT}/api/health`);
    console.log(`🔄 Workflow API: http://localhost:${PORT}/api/workflow`);
    console.log(`🎯 Adaptive API: http://localhost:${PORT}/api/adaptive`);
    console.log(`🌐 Knowledge Graph API: http://localhost:${PORT}/api/graph`);
    console.log(`🛡️  Anti-Cheat API: http://localhost:${PORT}/api/anti-cheat`);
    console.log(`===================================================`);
  });
};

startServer();

