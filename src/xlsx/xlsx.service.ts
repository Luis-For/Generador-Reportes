import { Injectable } from "@nestjs/common";
import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";
import * as XlsxReader from 'xlsx';

@Injectable()
export class XlsxService {
    generatePdf(data: any, outputPath: string, listOfData: Array<any>): string {
        if (!Array.isArray(data)) {
            throw new Error('data no es un array');
    }

        const  docPdf=new PDFDocument();
        const stream = fs.createWriteStream(outputPath);
        docPdf.pipe(stream);    

        //Agregar contenido al PDF

        //Titulo del documento
        docPdf.fontSize(16).text('Lista de usuarios', { align: 'center' });  
        docPdf.moveDown();
/*
        data.forEach((item: any, index: number) => {
            listOfData.forEach((header: any, key:number) => {
                docPdf.fontSize(12).text(`${header}: ${item[header]}`);
                            /*docPdf.fontSize(12).text(`${index+1}. ${JSON.stringify(item.listOfData[0])}`);
            docPdf.fontSize(12).text(`${index+1}. ${JSON.stringify(item.listOfData[1])}`);
            docPdf.fontSize(12).text(`${index+1}. ${JSON.stringify(item.listOfData[2])}`);
            docPdf.fontSize(12).text(`${index+1}. ${JSON.stringify(item.listOfData[3])}`);*/
    /*        }
            );
            docPdf.moveDown();
        });*/

        
    data.forEach((item: any, index: number) => {
        if (typeof item !== 'object' || item === null) return;

        docPdf.fontSize(14).text(`Usuario ${index + 1}`);
        docPdf.moveDown(0.5);

        listOfData.forEach((header: string) => {
            const value = item[header] ?? 'N/A';
            docPdf.fontSize(12).text(`${header}: ${value}`);
        });

        docPdf.moveDown();
    });
/*
        listOfData.forEach((header: any, index: number) => {
            docPdf.fontSize(13).text()
            docPdf.fontSize(12).text(`${header}`, { underline: true });
        }*/

        // Finalizar el documento y cerrandolo
        docPdf.end();
        return "PDF generated from XLSX"+outputPath;    //documento mas su nombre
    }

    generatePdfTestGpt(data: any[], outputPath: string, listOfData: string[]): string {
    const docPdf = new PDFDocument();
    const stream = fs.createWriteStream(outputPath);
    docPdf.pipe(stream);

    docPdf.fontSize(16).text('Lista de usuarios', { align: 'center' });
    docPdf.moveDown();

    if (!Array.isArray(data)) {
        throw new Error('data no es un array');
    }

    if (!Array.isArray(listOfData)) {
        throw new Error('listOfData no es un array');
    }

    data.forEach((item: any, index: number) => {
        if (typeof item !== 'object' || item === null) return;

        docPdf.fontSize(14).text(`Usuario ${index + 1}`);
        docPdf.moveDown(0.5);

        listOfData.forEach((header: string) => {
            const value = item[header] ?? 'N/A';
            docPdf.fontSize(12).text(`${header}: ${value}`);
        });

        docPdf.moveDown();
    });

    docPdf.end();
    return outputPath;
}


    //metodo en proceso
    extractData(file: File): Object{
        console.log(file);
        return "Data extracted from XLSX";
    }

    //metodo para procesar el archivo xlsx
    processXlsx(buffer: Buffer): any[] {
        const workbook = XlsxReader.read(buffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        return XlsxReader.utils.sheet_to_json(sheet);

        console.log(workbook);
    }

    //usar plantilla para generar el pdf
    generatePdfWithTemplate(data: any, templatePath: string, outputPath: string): string {
        //logica para usar plantilla
        
        return "PDF generated with template from XLSX";
    }
}