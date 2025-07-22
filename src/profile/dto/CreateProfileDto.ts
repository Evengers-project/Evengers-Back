import { IsArray, IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator"
import { CreateAddressDto } from "src/address/dto/CreateAddressDto"

export class CreateProfileDto extends CreateAddressDto {
  @IsString()
  @IsNotEmpty()
  firstname: string

  @IsString()
  @IsNotEmpty()
  lastname: string

  @IsDateString()
  @IsNotEmpty()
  birthdate: Date

  @IsString()
  @IsNotEmpty()
  phone: string

  @IsString()
  @IsOptional()
  profilePicture: string

  @IsArray()
  @IsNumber({}, { each: true })
  associations: number[]
}

export class CreateProfileDtoPayload extends CreateProfileDto {
  @IsNumber()
  @IsNotEmpty()
  userId: number
  @IsNumber()
  @IsNotEmpty()
  addressId: number
}
