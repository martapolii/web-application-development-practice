import express from 'express';
import taskRoutes from './routes/tasks.routes.js';

const app = express();
const PORT = 3002;

app.use(express.json()); // Middleware to parse JSON

// Routes
app.use('/api', taskRoutes);

app.listen(PORT, () => console.log(`Tasks service running on port ${PORT}`));
