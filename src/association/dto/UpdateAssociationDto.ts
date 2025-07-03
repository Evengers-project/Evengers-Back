import { IsString, Length, IsEmail, MaxLength, IsDateString, IsEnum, IsInt, IsPositive, IsNotEmpty, IsOptional } from "class-validator"

export class UpdateAssociationDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty({ message: "Le nom de l'association est obligatoire" })
  @MaxLength(100, { message: "Le nom de l'association ne peut pas dépasser 100 caractères." })
  name?: string

  @IsOptional()
  @IsDateString()
  @IsNotEmpty()
  foundingDate?: string

  @IsOptional()
  @IsEmail({}, { message: "L'email doit être valide" })
  @IsNotEmpty({ message: "L'email est obligatoire" })
  @MaxLength(255, {
    message: "L'email ne doit pas dépasser 255 caractères",
  })
  email?: string

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(20, {
    message: "Le numéro de téléphone ne doit pas dépasser 20 caractères",
  })
  phone?: string

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  description?: string

  @IsOptional()
  @IsInt()
  @IsNotEmpty()
  addressId?: number
}
