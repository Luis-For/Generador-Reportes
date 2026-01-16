import {ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { UserCreateDto } from "./user.dto/request/user.create.dto";
import * as bcrypt from 'bcrypt';
import { PrismaService } from "src/prisma/prisma.service";
//import { User } from '@prisma/client';
//import {User} from '@prisma/client';
import { Prisma, User } from "prisma/src/generated/prisma/client";
//import { User } from "src/generated/prisma";

@Injectable()
export class UserService{
    constructor(private readonly prisma:PrismaService){}
    async createUser(userData:UserCreateDto): Promise<User>{
        try{
            return await this.prisma.user.create({
                data:{
                    firstName:userData.firstName,
                    lastName: userData.lastName,
                    email:userData.email,
                    sex:userData.sex,
                    password: await bcrypt.hash(userData.password, 10), //Hash de la contraseña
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
        }catch(error){
            if(error instanceof Prisma.PrismaClientKnownRequestError && error.code==='P2002'){
                throw new ConflictException('El email ingresado ya existe')
            }
            throw error;
        }
    }

    async findUserByEmail(email_:string): Promise<User | null>{
        try{
            return await this.prisma.user.findUniqueOrThrow({where:{email:email_}});
        }catch(error){
            throw new NotFoundException(`Usuario con email ${email_} no encontrado`)
        }
    }

    async findUsers(): Promise<User[] | null>{
        return this.prisma.user.findMany({
            include: {
                userRoles:{include:{rol:true}}
            }
        });
    }

    async findAllUsers():Promise<User[]>{
        const users= this.prisma.user.findMany();
        return JSON.parse(
            JSON.stringify(users, (_, value) =>
            typeof value === 'bigint' ? value.toString() : value
            )
        );
        
    }
}