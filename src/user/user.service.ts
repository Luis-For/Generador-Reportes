import {Injectable } from "@nestjs/common";
import { PrismaService } from "prisma/prisma.service";
import { UserCreateDto } from "./user.dto/user.create.dto";
import {User} from "src/generated/prisma/client"
import * as bcrypt from 'bcrypt';
//import { Prisma } from "src/generated/prisma/browser";

@Injectable()
export class UserService{
    constructor(private readonly prisma:PrismaService){}
    //userData:Prisma.UserCreateInput
    async createUser(userData:UserCreateDto): Promise<User>{
        return this.prisma.user.create({
            data:{
                firstName:userData.firstName,
                lastName: userData.lastName,
                email:userData.email,
                sex:userData.sex,
                password: await bcrypt.hash(userData.password, 10),
                birthDate:new Date(userData.birthDay),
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

    async findUserByEmail(email:string): Promise<User | null>{
        return this.prisma.user.findUnique({
            where: {
                email
            }
        });
    }

    async findUsers(): Promise<User[] | null>{
        return this.prisma.user.findMany({
            include: {
                userRoles:{include:{rol:true}}
            }
        });
    }
}