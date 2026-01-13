import {Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/migrations/prisma.service";
import { UserCreateDto } from "./user.dto/user.create.dto";
import {User} from "src/generated/prisma/client"
import * as bcrypt from 'bcrypt';
//import { Prisma } from "src/generated/prisma/browser";

@Injectable()
export class UserService{
    constructor(private prisma:PrismaService){
        prisma.onModuleInit();
    }
    //userData:Prisma.UserCreateInput
    async createUser(userData:UserCreateDto): Promise<User>{
        return this.prisma.user.create({
            data:{
                firstName:userData.firstName,
                lastName: userData.lastName,
                email:userData.email,
                sex:userData.sex,
                password: await bcrypt.hash(userData.password, 10),
                birthDay:new Date(userData.birthDay),
                state: 'active',
                confirmationCode:'1212121212',
                confirmationCodeStatus:true,
                // userRoles:{
                //     create:{
                        
                //     }
                // }
            }
        });
    }

    async findUserByEmail(userEmail: String): Promise<User | null>{
        return this.prisma.findUnique(userEmail);
    }

    async findUsers(): Promise<User[] | null>{
        return this.prisma.findMany({
            include: {
                userRoles:{include:{role:true}}
            }
        });
    }
}