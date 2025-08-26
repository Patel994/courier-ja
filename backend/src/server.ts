import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import quoteRouter from './routes/quote';
import contactRouter from './routes/contact';

const app: Express = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/quote', quoteRouter);
app.use('/api/contact', contactRouter);

app.get('/', (req: Request, res: Response) => {
  res.send('Agape Courier Backend is running!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
