import { IsNotEmpty, IsOptional, IsString } from "class-validator"

export class UpdateAddressDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  location?: string

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  city?: string

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  country?: string

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  zipCode?: string
}