import { IsEmail, IsNotEmpty, IsString, IsStrongPassword, Matches, MinLength } from "class-validator"

export class LoginDtoRequest{
    @IsNotEmpty()
    @IsEmail()
    @Matches(/@(banasan\.com.co|test\.com.co)$/, {message:'El email tiene el dominio equivocado'})
    email: string
    @IsString()
    @MinLength(8,{message:'La contraseña debe tener al menos 8 caracteres'})
    @IsStrongPassword()
    password: string
}