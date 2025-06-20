import { IsBoolean, IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator"

export class CreateUserDto {
  @IsEmail({}, { message: "L'email doit être valide" })
  @IsNotEmpty({ message: "L'email est obligatoire" })
  email: string

  @IsString()
  @IsNotEmpty({ message: "Le mot de passe est obligatoire" })
  @MinLength(8, { message: "Le mot de passe doit contenir au moins 8 caractères" })
  password: string
}