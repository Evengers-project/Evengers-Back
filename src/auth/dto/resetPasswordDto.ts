import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator"

export class ResetPasswordDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(8, { message: "Le mot de passe doit contenir au moins 8 caractères" })
  @MaxLength(32, { message: "Le mot de passe ne doit pas contenir plus de 32 caractères" })
  actual_password: string

  @IsString()
  @IsNotEmpty()
  @MinLength(8, { message: "Le mot de passe doit contenir au moins 8 caractères" })
  @MaxLength(32, { message: "Le mot de passe ne doit pas contenir plus de 32 caractères" })
  new_password: string

  @IsString()
  @IsNotEmpty()
  @MinLength(8, { message: "Le mot de passe doit contenir au moins 8 caractères" })
  @MaxLength(32, { message: "Le mot de passe ne doit pas contenir plus de 32 caractères" })
  confirm_password: string
}
