import { Injectable } from "@nestjs/common";
import { PrismaClient } from "@prisma/client/extension";
import prismaConfig from "prisma.config";

@Injectable()
export class PrismaService extends PrismaClient{
    constructor(){
        //Al ser postgresql no necesito un adaptador
        super();        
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