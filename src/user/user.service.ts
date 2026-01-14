import {Injectable } from "@nestjs/common";
import { UserCreateDto } from "./user.dto/user.create.dto";
import * as bcrypt from 'bcrypt';
import { PrismaService } from "src/prisma/prisma.service";
import { User } from '@prisma/client';
//import { User } from "src/generated/prisma";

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
                //password: await bcrypt.hash(userData.password, 10),
                password:userData.password,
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