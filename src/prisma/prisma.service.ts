import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "prisma/src/generated/prisma/client";
import {PrismaPg} from '@prisma/adapter-pg'

@Injectable()
export class PrismaService extends PrismaClient
implements OnModuleDestroy, OnModuleInit{
    private readonly logger= new Logger("prisma-project");

    constructor(){
        const urlADAPTER= process.env.DATABASE_URL;
        console.log(process.env.DATABASE_PASSWORD);
        if(!urlADAPTER){
            throw new Error("URL DATABASE no esta definido");
        }

        const adapter = new PrismaPg({
        connectionString: urlADAPTER,
        });

        super({ adapter });
    }

    async onModuleInit() {
        try{
            await this.$connect();
            this.logger.log("DATABASE CONNECTED");
        }catch(error){
            this.logger.error("ERROR IN CONECTION ON DATABASE")
            throw error;
        }
    }

    async onModuleDestroy() {
        try{
            await this.$disconnect();
            this.logger.log("DATABASE DISCONNECTED");
        }catch(error){
            this.logger.error("ERROR IN DISCONECTION ON DATABASE")
            throw error;
        }
    }
}