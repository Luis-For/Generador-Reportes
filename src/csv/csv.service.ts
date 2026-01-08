import { Injectable, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import * as XLSX from 'xlsx';
import PDFDocument from 'pdfkit';

@Injectable()
export class CsvService {
  readXlsxByColumns(filename: string): Promise<{ name: string; email: string }[]> {
    const filePath = path.join(process.cwd(), 'uploads', filename);

    if (!fs.existsSync(filePath)) {
      throw new NotFoundException('Archivo XLSX no encontrado');
    }

    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0]; // Leer la primera hoja
    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(sheet);

    // Extraer solo los campos 'name' y 'email'
    const extractedData = data.map((row: any) => ({
      name: row['name'] || 'N/A',
      email: row['email'] || 'N/A',
    }));

    // Imprimir una pequeña cantidad en consola
    console.log('Datos extraídos:', extractedData.slice(0, 5));

    return Promise.resolve(extractedData);
  }

  generatePdf(data: { name: string; email: string }[], outputPath: string): void {
    const doc = new PDFDocument();
    const stream = fs.createWriteStream(outputPath);
    doc.pipe(stream);

    doc.fontSize(16).text('Lista de Nombres y Correos', { align: 'center' });
    doc.moveDown();

    data.forEach((item, index) => {
      doc.fontSize(12).text(`${index + 1}. Nombre: ${item.name}, Email: ${item.email}`);
    });

    doc.end();
  }
}
