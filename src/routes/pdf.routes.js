import { Router } from 'express';
import multer from '../config/multer.js';
import { createPdf } from '../controllers/pdf.controller.js';

const router = Router();

router.post('/from-images', multer.array('images'), createPdf);

export default router;
