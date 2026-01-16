import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post } from "@nestjs/common";
import { UserCreateDto } from "./user.dto/request/user.create.dto";
import { UserService } from "./user.service";
import { User } from "prisma/src/generated/prisma/client";

@Controller('user')
export class UserController{

    constructor(private readonly userService:UserService){}

    @Get('useremail')
    getUser(@Param() email:string){
        return this.userService.findUserByEmail(email);
    }

    @Post('register')
    registerUser(@Body() user:UserCreateDto){
        //console.log(this.userService.findUserByEmail(user.email).)
        return this.userService.createUser(user);
    }

    @Get('all-users')
    async findAllUsers(): Promise<User[]> {
        const users = await this.userService.findAllUsers();
        console.log('Usuarios encontrados:', users);
        return users;
    }
}