import { Type } from "class-transformer"
import { IsBoolean, IsNotEmpty, IsNumber, IsObject, IsOptional, IsString, ValidateNested } from "class-validator"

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
  @IsString()
  @IsNotEmpty()
  peopleExpected?: string

  @IsOptional()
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
  @IsString()
  @IsNotEmpty()
  city: string

  @IsOptional()
  @IsNumber()
  @IsNotEmpty()
  zipCode: number

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  country: string

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  typeId?: string

  @IsOptional()
  preset: string
}

export class UpdateEventDto {
  @IsNumber()
  @IsNotEmpty()
  id: number

  @IsNotEmpty()
  @ValidateNested()
  @Type(() => UpdateEventFormDto)
  form: UpdateEventFormDto
}
