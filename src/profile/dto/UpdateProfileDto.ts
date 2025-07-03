import { IsDateString, IsNotEmpty, IsOptional, IsString } from "class-validator"

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  firstname?: string

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  lastname?: string

  @IsOptional()
  @IsDateString()
  @IsNotEmpty()
  birthdate?: Date //"1995-06-15T00:00:00Z"

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  phone?: string

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  profilePicture?: string

  @IsOptional()
  @IsString()
  addressId?: number
}
