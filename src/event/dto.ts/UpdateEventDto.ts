import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator"

export class UpdateEventDto {
  @IsOptional()
  @IsString()
  name?: string

  @IsOptional()
  @IsString()
  description?: string

  @IsOptional()
  @IsNumber()
  peopleExpected?: number

  @IsOptional()
  eventPicture?: string

  @IsOptional()
  @IsBoolean()
  published?: boolean

  @IsOptional()
  @IsNumber()
  addressId?: number

  @IsOptional()
  @IsNumber()
  typeId?: number
}
