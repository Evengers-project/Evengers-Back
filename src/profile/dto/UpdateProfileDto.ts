import { IsDateString, IsNotEmpty, IsOptional, IsString } from "class-validator"

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  firstname?: string

  @IsOptional()
  @IsString()
  lastname?: string

  @IsOptional()
  @IsDateString()
  birthdate?: Date //"1995-06-15T00:00:00Z"

  @IsOptional()
  @IsString()
  phone?: string

  @IsOptional()
  @IsString()
  profilePicture?: string

  @IsOptional()
  @IsString()
  addressId?: number
}
