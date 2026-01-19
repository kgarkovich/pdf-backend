import { createPdfFromImages } from '../services/pdf.service.js';

export async function createPdf(req, res) {
  try {
    const pdf = await createPdfFromImages(req.files);
    res.type('application/pdf').send(pdf);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'PDF generation failed' });
  }
}
