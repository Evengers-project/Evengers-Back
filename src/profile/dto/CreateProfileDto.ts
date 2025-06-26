import { IsDate, IsDateString, IsNotEmpty, IsNumber, IsString } from "class-validator"

export class CreateProfileDto {
  @IsString()
  @IsNotEmpty()
  firstname: string

  @IsString()
  @IsNotEmpty()
  lastname: string

  @IsDateString()
  @IsNotEmpty()
  birthdate: Date

  @IsString()
  @IsNotEmpty()
  phone: string

  @IsString()
  profilePicture: string

  @IsNumber()
  @IsNotEmpty()
  addressId: number
}