import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { UserCreateDto } from "./user.dto/user.create.dto";

@Controller('user')
export class UserController{
    @Get(':id')
    getUser(@Param() email:string){

    }

    @Post('register')
    registerUser(){

    }
}