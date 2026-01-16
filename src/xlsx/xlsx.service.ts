import { Injectable } from "@nestjs/common";
import PDFDocument from "pdfkit";
import fs from "fs";
import { delay } from "rxjs";
import { Path } from "@nestjs/config";
import * as XLSX from 'xlsx';
import * as path from 'path';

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

    transformJsonForMonth(data:any){
        console.log(data)
    }

    transformExcelJson(data: any[], month: string) {

        type Data={
            mes:string,
            usuario: string,
            glpi_vpn:string,
            usuario_sm:string,
            sm_interno:string,
            sm_access:string,
            sm_access_inter:string,
            correo:string,
            password:string,
            pdf_generate?:string
        }

        const finalResult: Data[]=[];
        let currentMonth = '';
        let flag:boolean =false

        data.forEach((row)=>{
            const potentialMonth = row['__EMPTY'] ? String(row['__EMPTY']).trim() : '';

            if (potentialMonth.toLowerCase().includes('credenciales')) {
                currentMonth = potentialMonth;
            }

            //Saltamos las filas de encabezados de columna (Usuario, Correo, etc.)
            if (potentialMonth === 'Usuario' || row['DIRECCION TI - COPORATIVO'] === 'ACCESOS GENERALES - FINCAS') {
                return;
            }

            if(potentialMonth.toLowerCase().includes('credenciales')){
                if(potentialMonth==="Credenciales "+month) flag=true;
                else flag=false

                if(flag===true){
                    finalResult.push({
                        mes:currentMonth,
                        usuario: row['_EMPETY'],
                        glpi_vpn:row['_EMPETY1'],
                        usuario_sm:row['_EMPETY2'],
                        sm_interno:row['_EMPETY3'],
                        sm_access:row['_EMPETY4'],
                        sm_access_inter:row['_EMPETY5'],
                        correo:row['_EMPETY6'],
                        password:row['_EMPETY7'],
                        pdf_generate:row['_EMPETY8']
                    });
                }
            }
            if(currentMonth && potentialMonth && potentialMonth!=''){
                //if(row.currentMonth!=='Credenciales '+month){}
                // finalResult.push({
                //     mes:currentMonth,
                //     usuario: row['_EMPETY'],
                //     glpi_vpn:row['_EMPETY1'],
                //     usuario_sm:row['_EMPETY2'],
                //     sm_interno:row['_EMPETY3'],
                //     sm_access:row['_EMPETY4'],
                //     sm_access_inter:row['_EMPETY5'],
                //     correo:row['_EMPETY6'],
                //     password:row['_EMPETY7'],
                //     pdf_generate:row['_EMPETY8']
                // });
            }
        })

        // finalResult.forEach(()=>{
        //     console.log(finalResult)
        // })

        //console.log(finalResult)
        return finalResult;
    }

    procesarPorMes(rows: any[][]) {
        const resultado: Record<string, any[]> = {};

        let mesActual: string | null = null;
        let headers: string[] = [];

        for (const row of rows) {
            // Detectar título del mes
            if (
                typeof row[0] === 'string' &&
                row[0].toLowerCase().includes('credenciales')
            ) {
                mesActual = row[0].replace('Credenciales', '').trim();
                resultado[mesActual] = [];
                headers = [];
                continue;
            }

            // Detectar encabezados
            if (mesActual && headers.length === 0 && row[0] === 'Usuario') {
                headers = row;
                continue;
            }

            // Datos
            if (mesActual && headers.length && row.some(cell => cell !== '')) {
                const obj: any = {};
                headers.forEach((header, index) => {
                obj[header] = row[index];
                });
                resultado[mesActual].push(obj);
            }
        }

        return resultado;
    }


    leerExcelPorMes(file: Express.Multer.File) {
        const buffer=file.buffer
        const workbook = XLSX.read(file.buffer, { type: 'buffer' });
        const filePath = path.join(process.cwd(), 'files', 'credenciales.xlsx');

        //const workbook = XLSX.readFile(filePath);
        const sheet = workbook.Sheets[workbook.SheetNames[0]];

        // Excel a array de arrays
        const rows: any[][] = XLSX.utils.sheet_to_json(sheet, {
        header: 1,
        defval: '',
        });

        console.log(rows)
        return this.procesarPorMes(rows);
    }

    guardarUsuariosAImprimir(data: JSON){
        
    }
}