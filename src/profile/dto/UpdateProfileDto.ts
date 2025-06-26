import { IsDateString, IsNotEmpty, IsOptional, IsString } from "class-validator"

export class UpdateProfileDto {
  @IsString()
  firstname: string

  @IsString()
  @IsOptional()
  lastname: string

  @IsDateString()
  @IsOptional()
  birthdate: Date

  @IsString()
  @IsOptional()
  phone: string

  @IsString()
  profilePicture: string

  @IsOptional()
  @IsNotEmpty()
  addressId: number
}
