import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CsvModule } from './csv/csv.module';
import { XlsxModule } from './xlsx/xlsx.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [XlsxModule, UserModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
