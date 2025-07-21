import { Type } from "class-transformer"
import { IsArray, IsDateString, IsEmail, IsInt, IsNotEmpty, IsOptional, IsString, ValidateNested } from "class-validator"
import { UpdateAddressDto } from "src/address/dto/UpdateAddressDto"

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
  @ValidateNested()
  @Type(() => UpdateAddressDto)
  address?: UpdateAddressDto

  @IsOptional()
  @IsEmail()
  email?: string

  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  associations?: number[]
}
