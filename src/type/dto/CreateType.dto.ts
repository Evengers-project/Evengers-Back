import { IsString, IsNotEmpty, MaxLength } from "class-validator"

export class CreateTypeDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50, { message: "Le nom ne peut pas dépasser 50 caractères." })
  name: string
}
