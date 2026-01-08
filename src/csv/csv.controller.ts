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
        if (!file.originalname.endsWith('.csv')) {
          return callback(
            new Error('Solo se permiten archivos CSV'),
            false,
          );
        }
        callback(null, true);
      },
    }),
  )
  uploadCsv(@UploadedFile() file: Express.Multer.File) {
    return {
      message: 'Archivo CSV almacenado correctamente',
      filename: file.filename,
      path: file.path,
    };
  }

  @Get('read/:filename')
  async readCsv(@Param('filename') filename: string) {
    return this.csvService.readCsvByColumns(filename);
  }
}
