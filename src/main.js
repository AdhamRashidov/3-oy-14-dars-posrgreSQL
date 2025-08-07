import express from 'express';
import indexRouter from './routes/index.route.js';

const PORT = 3000;

const app = express();

app.use(express.json());

app.use('/psql', indexRouter);

app.listen(3000, () => console.log('Server running on port', PORT));