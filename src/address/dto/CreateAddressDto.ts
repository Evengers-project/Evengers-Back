import { IsNotEmpty, IsNumber, IsOptional, IsString, Max, Min } from "class-validator"

export class CreateAddressDto {
  @IsString()
  @IsNotEmpty()
  location: string

  @IsString()
  @IsNotEmpty()
  city: string

  @IsString()
  @IsNotEmpty()
  country: string

  @IsString()
  @IsNotEmpty()
  zipCode: string

  @IsNumber()
  @IsOptional()
  @Min(-180)
  @Max(180)
  longitude?: number

  @IsNumber()
  @IsOptional()
  @Min(-90)
  @Max(90)
  latitude?: number
}
