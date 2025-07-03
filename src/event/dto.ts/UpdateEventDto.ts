import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator"

export class UpdateEventDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  name?: string

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  description?: string

  @IsOptional()
  @IsNumber()
  @IsNotEmpty()
  peopleExpected?: number

  @IsOptional()
  @IsNotEmpty()
  eventPicture?: string

  @IsOptional()
  @IsBoolean()
  @IsNotEmpty()
  published?: boolean

  @IsOptional()
  @IsNumber()
  @IsNotEmpty()
  addressId?: number

  @IsOptional()
  @IsNumber()
  @IsNotEmpty()
  typeId?: number
}
