import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bookRoutes from './routes/book.routes';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', bookRoutes);

export default app;