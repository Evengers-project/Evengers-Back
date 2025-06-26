import { IsBoolean, IsDate, IsDateString, IsNotEmpty, IsNumber, IsString } from "class-validator"

export class CreateEventDto {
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
  @IsNotEmpty()
  published: boolean

  @IsNumber()
  @IsNotEmpty()
  addressId: number

  @IsNumber()
  @IsNotEmpty()
  typeId: number
}
