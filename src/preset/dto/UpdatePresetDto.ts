import { ArrayNotEmpty, ArrayUnique, IsArray, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator"

export class CreatePresetDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(50, { message: "Le nom ne peut pas dépasser 50 caractères." })
  name?: string

  @IsOptional()
  @IsInt()
  typeId?: number

  @IsOptional()
  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  @IsInt({ each: true })
  abilityIds?: number[]
}
