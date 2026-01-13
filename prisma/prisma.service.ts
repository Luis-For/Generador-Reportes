import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { url } from "inspector";
import { PrismaClient } from '@prisma/client';
import { adapter } from "prisma.config";
//import { PrismaClient } from "src/generated/prisma/client";

@Injectable()
export class PrismaService extends PrismaClient
implements OnModuleInit, OnModuleDestroy{
    constructor(){
        //const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL });
        super({adapter});
    }

    async onModuleInit() {
        // Conecta a la base de datos al iniciar el módulo
        await this.$connect();
    }

    async onModuleDestroy() {
        // Cierra la conexión al apagar la aplicación
        await this.$disconnect();
    }
}