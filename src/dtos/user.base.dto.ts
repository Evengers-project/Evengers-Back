import { IsEmail, IsNotEmpty, IsString, MinLength, Matches } from "class-validator"

export class UserBaseDto {
  @IsEmail()
  @IsNotEmpty()
  email: string

  @IsString()
  @MinLength(8, { message: "Le mot de passe doit contenir au moins 8 caractères" })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]+$/, {
    message: "Le mot de passe doit contenir au moins une lettre et un chiffre",
    //TODO rajouter plus de contraintes
  })
  password: string
}
