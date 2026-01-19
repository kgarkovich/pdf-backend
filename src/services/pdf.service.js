import fs from 'fs';
import { PDFDocument, rgb, degrees } from 'pdf-lib';

export async function createPdfFromImages(files) {
  const pdfDoc = await PDFDocument.create();

  for (const file of files) {
    const bytes = fs.readFileSync(file.path);
    const image = file.mimetype === 'image/png'
      ? await pdfDoc.embedPng(bytes)
      : await pdfDoc.embedJpg(bytes);

    const page = pdfDoc.addPage([image.width, image.height]);
    page.drawImage(image, { x: 0, y: 0 });

    page.drawText('WATERMARK', {
      x: image.width / 4,
      y: image.height / 2,
      size: 48,
      rotate: degrees(45),
      color: rgb(0.7, 0.7, 0.7),
      opacity: 0.2,
    });

    fs.unlinkSync(file.path);
  }

  return Buffer.from(await pdfDoc.save());
}
