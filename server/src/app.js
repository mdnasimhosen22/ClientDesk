// Express app setup: middleware, routes, error handler।
import express from 'express';
import cors from 'cors';
import routes from './routes/index.js';
import { notFound, errorHandler } from './middleware/error.middleware.js';

const app = express();

app.use(cors()); // frontend (5173) theke request ashe, tai CORS dorkar
app.use(express.json());

app.get('/', (req, res) => res.json({ ok: true, service: 'ClientDesk API' }));

app.use('/api', routes); // frontend er axios baseURL /api te point kore

app.use(notFound);
app.use(errorHandler);

export default app;
