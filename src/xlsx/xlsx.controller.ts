import { Body, Controller, Get, Post, UploadedFile } from "@nestjs/common";
import { XlsxService } from "./xlsx.service";
import { FileInterceptor } from "@nestjs/platform-express";
import { UseInterceptors } from "@nestjs/common";
import { File } from "buffer";
import * as XlsxReader from 'xlsx';

@Controller('xlsx')
export class XlsxController {
    constructor(private readonly excelService: XlsxService) {}

    @Post('upload')
    @UseInterceptors(FileInterceptor('file'))
    async uploadXlsxFile(@UploadedFile() file: Express.Multer.File, @Body('listOfData') listOfMonth: string) {
        if(!file) {
            throw new Error('No se recibió ningún archivo. Asegúrate de enviarlo con el campo "file".');
        }
        //convertir el string a array
        const parsedList = JSON.parse(listOfMonth)

        //const workbookData = XlsxReader.readFile(file.path);
        const workbook = XlsxReader.read(file.buffer, { type: 'buffer' });

        //hacemos la extracion a la primera hoja
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];

        const JsonData = XlsxReader.utils.sheet_to_json(sheet);
        //JsonData.
        //this.excelService.transformJsonForMonth(JsonData);

        console.log(this.excelService.transformExcelJson(JsonData, "Enero"))
        //this.excelService.transformExcelJson(JsonData, "Enero")
        //this.excelService.transformExcelJson(JsonData, "Enero");
        //console.log(JsonData)

        // JsonData.forEach((element:string, indx:number)=>{
        //     console.log(element)
        //     if(indx>=20){
        //         throw new Error("FALLO INTERRUMPIDO")
        //     }
        // })

        // //const outhPath = `./uploads/${file.filename.replace('.xlsx', '.pdf')}`;
        // const outPath = `./uploads/${file.originalname.replace('.xlsx', '.pdf')}`;
        // //ruta de exportacion del archivo pdf
        // //const outPath = `./uploads/${file.originalname.replace('.xlsx', '.pdf')}`;


        // this.excelService.generatePdf(JsonData, outPath, parsedList);
        // //this.excelService.generatePdfTestGpt(JsonData, outPath, parsedList);

        // return {
        //     fileName: file.originalname,
        //     rows: JsonData.length,
        //     data: JsonData.slice(0, 5), //muestra de 5
        //     pdfPath: outPath
        // }
    }

    //chat modificar el metodo para generar pdf
   @Post('generate')
    generatePdf(@Body() body: { data: any[] }) {
        body.data=this.uploadXlsxFile as any; //solo para evitar error de typescript
        const outputPath = './uploads/reporte.pdf';
        this.excelService.generatePdf(body.data, outputPath, []);

        return { message: 'PDF generado correctamente', path: outputPath };
    }

    @Get('credenciales')
    @UseInterceptors(FileInterceptor('file'))
    getCredenciales(@UploadedFile() file: Express.Multer.File) {
        if(!file) {
            throw new Error('No se recibió ningún archivo. Asegúrate de enviarlo con el campo "file".');
        }
        const jsoData=this.excelService.leerExcelPorMes(file);
        //this.excelService.generatePdf
        return this.excelService.leerExcelPorMes(file)
    }

}