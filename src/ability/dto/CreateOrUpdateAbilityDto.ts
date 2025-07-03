import { IsNotEmpty, IsString, MaxLength } from "class-validator"

export class CreateOrUpdateAbilityDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50, { message: "Le nom ne peut pas dépasser 50 caractères." })
  name: string
}
