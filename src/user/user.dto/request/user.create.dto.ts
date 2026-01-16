import { IsEmail, IsNotEmpty, IsStrongPassword, isStrongPassword, maxLength, MaxLength, minLength, MinLength } from "class-validator";
import { max } from "rxjs";

export class UserCreateDto{
    @MinLength(2)
    firstName!: string
    lastName!: string
    @IsEmail()
    email!:string
    @IsStrongPassword({minLength:8,minUppercase:1, minLowercase:1, minSymbols: 1},{message:'error'})
    @IsNotEmpty()
    password!: string
    sex!:string
    birthDay!: Date
}