import { IsNotEmpty, IsNumber, IsString } from "class-validator"

export class CreateGeoLocDto {
  @IsString()
  @IsNotEmpty()
  objectType: string

  @IsNumber()
  @IsNotEmpty()
  objetctId: number

  @IsNotEmpty()
  location: {
    type: "Point"
    coordinates: [number, number]
  }
}
