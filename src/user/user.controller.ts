import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { UserCreateDto } from "./user.dto/user.create.dto";
import { UserService } from "./user.service";

@Controller('user')
export class UserController{

    constructor(private readonly userService:UserService){}

    @Post('register')
    registerUser(@Body() user:UserCreateDto){
        if(user===null || user===undefined) throw new Error('Error el objeto esta vacio.');
        return this.userService.createUser(user);
    }
}