import { IsEmail, IsNotEmpty, MaxLength } from "class-validator"

export class UserMailDto {
  @IsEmail()
  @IsNotEmpty()
  @MaxLength(255, {
    message: "L'email ne doit pas dépasser 255 caractères",
  })
  email: string
}
