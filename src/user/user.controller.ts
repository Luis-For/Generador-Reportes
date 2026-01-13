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
    @HttpCode(HttpStatus.FOUND)
    registerUser(@Body() user:UserCreateDto){
        return this.userService.createUser(user);
    }
}