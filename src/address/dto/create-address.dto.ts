import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator"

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
  longitude: number

  @IsNumber()
  @IsOptional()
  latitude: number
}

export class CreateAddressDtoPayload extends CreateAddressDto {
  @IsNumber()
  @IsNotEmpty()
  userId: number
}
