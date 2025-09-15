import express from 'express';
import cors from 'cors';
import notesRoutes from './routes/notesRoutes.js';
import errorHandler from './middlewares/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/notes', notesRoutes);

app.use(errorHandler);

export default app;
