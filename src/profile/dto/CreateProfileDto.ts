import { IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator"
import { CreateAddressDto } from "src/address/dto/create-address.dto"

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
}

export class CreateProfileDtoPayload extends CreateProfileDto {
  @IsNumber()
  @IsNotEmpty()
  userId: number
  @IsNumber()
  @IsNotEmpty()
  addressId: number
}
