import { ArrayNotEmpty, ArrayUnique, IsArray, IsInt, IsNotEmpty, IsString, MaxLength } from "class-validator"

export class CreatePresetDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50, { message: "Le nom ne peut pas dépasser 50 caractères." })
  name: string

  @IsInt()
  typeId: number

  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  @IsInt({ each: true })
  abilityIds: number[]
}
