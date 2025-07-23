import { IsNotEmpty, IsNumber, IsString } from "class-validator"

export class CreateGeoLocDto {
  @IsString()
  @IsNotEmpty()
  objectType: string

  @IsNumber()
  @IsNotEmpty()
  objectId: number

  @IsNumber()
  @IsNotEmpty()
  addressId: number

  @IsNotEmpty()
  location: {
    type: "Point"
    coordinates: [number, number]
  }
}
