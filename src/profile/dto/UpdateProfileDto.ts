import { IsDateString, IsNotEmpty, IsOptional, IsString } from "class-validator"

export class UpdateProfileDto {
  @IsString()
  @IsOptional()
  firstname: string

  @IsString()
  @IsOptional()
  lastname: string

  @IsDateString()
  @IsOptional()
  birthdate: Date //"1995-06-15T00:00:00Z"

  @IsString()
  @IsOptional()
  phone: string

  @IsOptional()
  @IsString()
  profilePicture: string

  @IsOptional()
  @IsNotEmpty()
  addressId: number
}
