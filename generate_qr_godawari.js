import QRCode from 'qrcode';
import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';
import { PRODUCTS } from './src/productsData.js';

const DOMAIN = 'https://godawari-agrotech.vercel.app';
const outDir = path.join(process.cwd(), 'new qr c');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const generatePDF = (product) => {
  return new Promise(async (resolve, reject) => {
    const productName = product.displayName || product.brand;
    const slug = productName.trim().replace(/\s+/g, '-');
    const url = `${DOMAIN}/${slug}`;
    const pdfPath = path.join(outDir, `${productName}.pdf`);

    try {
      const qrDataUrl = await QRCode.toDataURL(url, {
        width: 400,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#ffffff'
        }
      });
      const base64Data = qrDataUrl.replace(/^data:image\/png;base64,/, '');
      const imgBuffer = Buffer.from(base64Data, 'base64');

      const doc = new PDFDocument({ size: 'A4', margin: 50 });
      const stream = fs.createWriteStream(pdfPath);
      doc.pipe(stream);

      const pageWidth = doc.page.width;
      const qrSize = 280;

      doc.moveDown(4);
      doc.fontSize(28)
         .font('Helvetica-Bold')
         .fillColor('#111827')
         .text(productName, { align: 'center' });

      doc.moveDown(2);
      const qrX = (pageWidth - qrSize) / 2;
      doc.image(imgBuffer, qrX, doc.y, { width: qrSize, height: qrSize });

      doc.moveDown(13);
      doc.fontSize(12)
         .font('Helvetica')
         .fillColor('#0284c7')
         .text(url, { align: 'center', link: url, underline: true });

      doc.end();

      stream.on('finish', () => {
        console.log(`[OK] Generated: ${pdfPath} -> ${url}`);
        resolve(pdfPath);
      });
      stream.on('error', reject);
    } catch (err) {
      reject(err);
    }
  });
};

async function main() {
  for (const product of PRODUCTS) {
    await generatePDF(product);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
