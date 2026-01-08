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
    async uploadXlsxFile(@UploadedFile() file: Express.Multer.File){
        if(!file) {
            throw new Error('No se recibió ningún archivo. Asegúrate de enviarlo con el campo "file".');
        }

        //const workbookData = XlsxReader.readFile(file.path);
        const workbook = XlsxReader.read(file.buffer, { type: 'buffer' });

        //hacemos la extracion a la primera hoja
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];

        const JsonData = XlsxReader.utils.sheet_to_json(sheet);

        //const outhPath = `./uploads/${file.filename.replace('.xlsx', '.pdf')}`;
        //const outPath = `./uploads/${file.originalname.replace('.xlsx', '.pdf')}`;
        const outPath = `./uploads/${file.originalname.replace('.xlsx', '.pdf')}`;


        this.excelService.generatePdf(JsonData, outPath);

        return {
            fileName: file.originalname,
            rows: JsonData.length,
            data: JsonData.slice(0, 5), //muestra de 5
            pdfPath: outPath
        }
    }
/*
          @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadAndGeneratePdf(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new Error('No se recibió ningún archivo. Asegúrate de enviarlo con el campo "file".');
    }

    // Procesar el archivo y extraer los datos
    const data = this.excelService.processXlsx(file.buffer);

    // Generar el PDF con los datos extraídos
    const outputPath = `./uploads/${file.originalname.replace('.xlsx', '.pdf')}`;
    this.excelService.generatePdf(data, outputPath);

    return {
      message: 'Archivo procesado y PDF generado correctamente',
      pdfPath: outputPath,
      rows: data.length,
      data: data.slice(0, 5), // Muestra de 5 filas
    };
  }*/

    //chat modificar el metodo para generar pdf
   @Post('generate')
    generatePdf(@Body() body: { data: any[] }) {
        body.data=this.uploadXlsxFile as any; //solo para evitar error de typescript
        const outputPath = './uploads/reporte.pdf';
        this.excelService.generatePdf(body.data, outputPath);

        return { message: 'PDF generado correctamente', path: outputPath };
    }
}