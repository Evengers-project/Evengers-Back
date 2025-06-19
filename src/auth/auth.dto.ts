import { IsEmail, IsNotEmpty, IsString } from "class-validator"

export class RegisterDto {
  @IsEmail()
  @IsNotEmpty()
  email: string
  @IsNotEmpty()
  @IsString()
  password: string
}

export class LoginDto {
  @IsEmail()
  @IsNotEmpty()
  email: string
  @IsString()
  @IsNotEmpty()
  password: string
}
