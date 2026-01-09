import { Injectable } from "@nestjs/common";
import PDFDocument from "pdfkit";
import fs from "fs";
/**
 * Servicio para procesar archivos XLSX y generar un pdf a partir de los datos con una plantilla
 */
@Injectable()
export class XlsxService {
    generatePdf(data: any, outputPath: string, listOfData: Array<any>):string {
        //verificacion que es un array y no otro tipo de dato
        if (!Array.isArray(data)) {
            throw new Error('data no es un array');
        }

        if (!Array.isArray(listOfData)) {
            throw new Error('listOfData no es un array');
        }

        //creando el ambiente de trabajo del pdf
        const  docPdf=new PDFDocument({margin:0});
        const stream = fs.createWriteStream(outputPath);
        docPdf.pipe(stream);    
        docPdf.lineGap(4);
        docPdf.font('Helvetica-Bold');

        let y=90;   //variable para la posiciones de los elementos del texto en la posicion Y
        let x=0;

        //iterando y asigando los datos
        data.forEach((item: any, index: number) => {
            docPdf.image('src/assets/template-accesos_page-0001.jpg', 0,0,{ width: docPdf.page.width, height: docPdf.page.height,fontSize:52});
            if (typeof item !== 'object' || item === null) return;

            listOfData.forEach((header: string, indexOfLine:number) => {
                const value = item[header] ?? 'N/A';
                indexOfLine<3? docPdf.fontSize(14).text(`${value}`, x, 90, { align: 'left' }).fontSize(12):docPdf.text(`${header}: ${value}`, 0, y, { align: 'center' });
                console.log('Writing value:', value, 'length:', value.toString().length);
                y += 20;
                console.log(indexOfLine);
                x=+value.toString().length*indexOfLine*2;
                console.log('Y position:', y);
                if(indexOfLine%2===0 && indexOfLine!==0 && indexOfLine>=2) y+=20;
                if(indexOfLine===listOfData.length-1) y=90;
            });
            index<data.length-1 ? docPdf.addPage(): null;
            console.log(index,'---',data.length);
        });
        // Finalizar el documento y cerrandolo
        docPdf.end();
        //Documento finalizado mas su nombe
        return "PDF generated from XLSX"+outputPath;    
    }
}