import express from 'express';
import cors from 'cors';
import pdfRoutes from './routes/pdf.routes.js';

const app = express();

app.use(cors());
app.use('/pdf', pdfRoutes);

export default app;