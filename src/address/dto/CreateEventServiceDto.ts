import { IsBoolean, IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator"

export class CreateEventServiceDto {
  @IsString()
  @IsNotEmpty()
  name: string

  @IsDateString()
  @IsNotEmpty()
  startDate: Date

  @IsDateString()
  @IsNotEmpty()
  endDate: Date

  @IsString()
  @IsNotEmpty()
  description: string

  @IsNumber()
  @IsNotEmpty()
  peopleExpected: number

  @IsNotEmpty()
  eventPicture: string

  @IsBoolean()
  @IsOptional()
  published?: boolean

  @IsNumber()
  @IsNotEmpty()
  typeId: number

  @IsString()
  @IsNotEmpty()
  addressId: number
}
