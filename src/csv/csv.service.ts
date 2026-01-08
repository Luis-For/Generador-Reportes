import { Injectable, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import * as csv from 'csv-parser';

@Injectable()
export class CsvService {
  readCsvByColumns(filename: string): Promise<any[]> {
    const filePath = path.join(process.cwd(), 'uploads', filename);

    if (!fs.existsSync(filePath)) {
      throw new NotFoundException('Archivo CSV no encontrado');
    }

    return new Promise((resolve, reject) => {
      const results: any[] = [];

      fs.createReadStream(filePath)
        .pipe(csv.default())
        .on('data', (data) => {

          /**
           * {
           *   columna1: 'valor',
           *   columna2: 'valor',
           *   columna3: 'valor'
           * }
           */
          results.push(data);
        })
        .on('end', () => {
          resolve(results);
        })
        .on('error', (error) => {
          reject(error);
        });
    });
  }
}
