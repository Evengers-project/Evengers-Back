import { IsInt, IsNotEmpty, IsString, MaxLength, Min } from "class-validator"

export class CreateOrUpdateRoleDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50, { message: "Le nom du rôle ne peut dépasser 50 caractères" })
  name: string

  @IsInt({ message: "Le niveau doit être un entier" })
  @IsNotEmpty()
  @Min(0, { message: "Le niveau doit être au moins 0" })
  level: number
}
