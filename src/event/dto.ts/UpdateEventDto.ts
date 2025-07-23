import { IsBoolean, IsNotEmpty, IsNumber, IsObject, IsOptional, IsString } from "class-validator"

export class UpdateEventFormDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  name?: string

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  description?: string

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  startDate: string

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  endDate: string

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
  @IsString()
  @IsNotEmpty()
  address: string

  @IsOptional()
  @IsNumber()
  @IsNotEmpty()
  city: string

  @IsOptional()
  @IsNumber()
  @IsNotEmpty()
  zipCode: number

  @IsOptional()
  @IsNumber()
  @IsNotEmpty()
  country: string

  @IsOptional()
  @IsNumber()
  @IsNotEmpty()
  typeId?: number
}

export class UpdateEventDto {
  @IsNumber()
  @IsNotEmpty()
  id: number

  @IsObject()
  @IsNotEmpty()
  form: UpdateEventFormDto
}
