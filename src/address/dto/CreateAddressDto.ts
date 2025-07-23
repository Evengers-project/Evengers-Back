import { IsNotEmpty, IsNumber, IsOptional, IsString, Max, Min, ValidateNested } from "class-validator"
import { CreateGeoLocDto } from "./CreateGeoLocDto"
import { Type } from "class-transformer"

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

  @IsOptional()
  @ValidateNested()
  @Type(() => CreateGeoLocDto)
  geoLoc?: CreateGeoLocDto
}
