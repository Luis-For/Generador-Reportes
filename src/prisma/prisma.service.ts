import { Injectable } from "@nestjs/common";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from '@prisma/client';
import { readReplicas } from "@prisma/extension-read-replicas";

@Injectable()
export class PrismaService extends PrismaClient{
/*
    constructor(){
        const prisma = new PrismaClient({
        accelerateUrl: process.env.DATABASE_URL!,
        });
        const adapter = new PrismaPg({
            connectionString: process.env.DATABASE_URL as string,
        });
        super({adapter});
        // Create replica clients with adapters
        const replicaAdapter1 = new PrismaPg({
        connectionString: process.env.DATABASE_REPLICA_SUPER_ADMIN_URL_1 as string,
        });

        const replicaAdapter2 = new PrismaPg({
        connectionString: process.env.DATABASE_REPLICA_SUPER_ADMIN_URL_2 as string,
        });

        const replicaClient1 = new PrismaClient({ adapter: replicaAdapter1 });
        const replicaClient2 = new PrismaClient({ adapter: replicaAdapter2 });

        // Extend with read replicas
        this.$extends(
        readReplicas({
            replicas: [replicaClient1, replicaClient2],
        }),
        );
    }*/


    constructor() {
        const pool = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
        super({ adapter: pool });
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