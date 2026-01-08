import {
  Controller,
  Post,
  Get,
  UploadedFile,
  UseInterceptors,
  Param,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { CsvService } from './csv.service';
import * as fs from 'fs';
import * as path from 'path';

@Controller('csv')
export class CsvController {
  constructor(private readonly csvService: CsvService) {}

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
      }),

      fileFilter: (_req, file, callback) => {
        if (!file.originalname.endsWith('.xlsx')) {
          return callback(new Error('Solo se permiten archivos XLSX'), false);
        }
        callback(null, true);
      },
    }),
  )
  async uploadAndProcessCsv(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new Error('No se recibió ningún archivo. Asegúrate de enviarlo con el campo "file".');
    }

    // Eliminar archivos anteriores
    const uploadsDir = path.join(process.cwd(), 'uploads');
    fs.readdirSync(uploadsDir).forEach((existingFile) => {
      if (existingFile !== file.filename) {
        fs.unlinkSync(path.join(uploadsDir, existingFile));
      }
    });

    // Procesar el archivo subido
    const extractedData = await this.csvService.readXlsxByColumns(file.filename);

    // Filtrar datos (ejemplo: solo filas con correos válidos)
    const filteredData = extractedData.filter((row) => row.email && row.email.includes('@'));

    // Generar PDF con los datos filtrados
    const outputPath = `./uploads/${file.filename.replace('.xlsx', '.pdf')}`;
    this.csvService.generatePdf(filteredData, outputPath);

    return {
      message: 'Archivo procesado y PDF generado correctamente',
      pdfPath: outputPath,
    };
  }
  

  @Get('read/:filename')
  async readCsv(@Param('filename') filename: string) {
    return this.csvService.readXlsxByColumns(filename); 
  }

  @Post('generate-pdf')
  async generatePdf(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new Error('No se recibió ningún archivo. Asegúrate de enviarlo con el campo "file".');
    }
    

    const extractedData = await this.csvService.readXlsxByColumns(file.filename);
    const outputPath = `./uploads/${file.filename.replace('.xlsx', '.pdf')}`;
    this.csvService.generatePdf(extractedData, outputPath);

    return {
      message: 'PDF generado correctamente',
      pdfPath: outputPath,
    };
  }
}
