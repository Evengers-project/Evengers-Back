import { IsString, Length, IsEmail, MaxLength, IsDateString, IsEnum, IsInt, IsPositive, IsNotEmpty } from "class-validator"
import { AssociationStatus } from "@prisma/client"

export class CreateAssociationDto {
  @IsString()
  @IsNotEmpty({ message: "Le nom de l'association est obligatoire" })
  @MaxLength(100, { message: "Le nom de l'association ne peut pas dépasser 100 caractères." })
  name: string

  @IsDateString()
  @IsNotEmpty()
  foundingDate: string

  @IsEmail({}, { message: "L'email doit être valide" })
  @IsNotEmpty({ message: "L'email est obligatoire" })
  @MaxLength(255, {
    message: "L'email ne doit pas dépasser 255 caractères",
  })
  email: string

  @IsString()
  @IsNotEmpty()
  @MaxLength(20, {
    message: "Le numéro de téléphone ne doit pas dépasser 20 caractères",
  })
  phone: string

  @IsString()
  @IsNotEmpty()
  description: string

  @IsInt()
  @IsNotEmpty()
  addressId: number
}
