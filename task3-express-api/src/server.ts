import express, { Request, Response } from 'express';
import { observabilityLogger } from './middleware/observability';
import userRoutes from './routes/userRoutes';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(observabilityLogger); // global logging middleware, applied to every request
app.use(express.json()); // payload parsing for POST/PUT bodies

app.get('/', (req: Request, res: Response) => {
  res.status(200).json({ message: 'Task 3 Express API is running' });
});

app.use('/api/users', userRoutes);

// Catch-all 404
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Not Found', path: req.originalUrl });
});

app.listen(PORT, () => {
  console.log(`Task 3 Express API listening on http://localhost:${PORT}`);
});
