import { IsBoolean, IsDateString, IsNotEmpty, IsNumber, IsString } from "class-validator"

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

  @IsNumber()
  @IsNotEmpty()
  organizer: number

  @IsNumber()
  @IsNotEmpty()
  typeId: number

  @IsString()
  @IsNotEmpty()
  address: string

  @IsString()
  @IsNotEmpty()
  city: string

  @IsString()
  @IsNotEmpty()
  country: string

  @IsNumber()
  @IsNotEmpty()
  zipCode: string
}
