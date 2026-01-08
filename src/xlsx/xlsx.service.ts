import { Injectable } from "@nestjs/common";
import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";
import * as XlsxReader from 'xlsx';

@Injectable()
export class XlsxService {
    generatePdf(data: any, outputPath: string): string {
        const  docPdf=new PDFDocument();
        const stream = fs.createWriteStream(outputPath);
        docPdf.pipe(stream);    
        //Titulo del documento
        docPdf.fontSize(16).text('Lista de usuarios', { align: 'center' });  
        docPdf.moveDown();

        data.forEach((item: any, index: number) => {
            docPdf.fontSize(12).text(`${index+1}. ${JSON.stringify(item.Nombre)}`);
            docPdf.fontSize(12).text(`${index+1}. ${JSON.stringify(item.Login)}`);
            docPdf.fontSize(12).text(`${index+1}. ${JSON.stringify(item.Perfil)}`);
            docPdf.fontSize(12).text(`${index+1}. ${JSON.stringify(item.Dependencias)}`);
            docPdf.moveDown();
        });

        // Finalizar el documento y cerrandolo
        docPdf.end();
        return "PDF generated from XLSX";
    }

    extractData(file: File): Object{
        console.log(file);
        return "Data extracted from XLSX";
    }

    processXlsx(buffer: Buffer): any[] {
        const workbook = XlsxReader.read(buffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        return XlsxReader.utils.sheet_to_json(sheet);

        console.log(workbook);
    }
}