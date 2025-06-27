import { IsNotEmpty, IsString, MaxLength } from "class-validator"

export class CreateAbilityDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50, { message: "Le nom ne peut pas dépasser 50 caractères." })
  name: string
}
