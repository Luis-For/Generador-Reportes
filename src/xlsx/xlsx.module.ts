import { Module } from "@nestjs/common";
import { XlsxController } from "./xlsx.controller";
import { XlsxService } from "./xlsx.service";

@Module({
    controllers : [XlsxController],
    providers : [XlsxService]
})
export class XlsxModule {}