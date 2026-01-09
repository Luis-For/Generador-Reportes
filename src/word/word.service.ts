import * as fs from 'fs';
import * as path from 'path';
import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';
import { Injectable } from '@nestjs/common';
//generate for word files
@Injectable()
export class WordService {
  generateWord(data: any): Buffer {
    const templatePath = path.join(
      process.cwd(),
      'src\template',
      'template-accesos.docx',
    );

    const content = fs.readFileSync(templatePath, 'binary');
    const zip = new PizZip(content);

    const doc = new Docxtemplater(zip, {
      paragraphLoop: true,
      linebreaks: true,
    });

    doc.render(data); 

    const buffer = doc.getZip().generate({
      type: 'nodebuffer',
      compression: 'DEFLATE',
    });
    let x=2;
    return buffer;
  }
}
