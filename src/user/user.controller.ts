import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post } from "@nestjs/common";
import { UserCreateDto } from "./user.dto/user.create.dto";
import { UserService } from "./user.service";

@Controller('user')
export class UserController{

    constructor(private readonly userService:UserService){}

    @Get(':id')
    getUser(@Param() email:string){

    }

    @Post('register')
    @HttpCode(HttpStatus.FOUND) //CODIGO POR PROBAR Y DAR UNA RESPUESTA
    registerUser(@Body() user:UserCreateDto){
        console.log("Tipo de password:", typeof process.env.POSTGRES_PASSWORD);
        console.log("Valor del password:", process.env.POSTGRES_PASSWORD);
        return this.userService.createUser(user);
    }
}//SD