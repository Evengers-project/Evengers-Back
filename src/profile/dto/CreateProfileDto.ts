import { IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator"

export class CreateProfileDto {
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

  @IsNumber()
  @IsNotEmpty()
  addressId: number
}

export class CreateProfileDtoPayload extends CreateProfileDto {
  @IsNumber()
  @IsNotEmpty()
  userId: number
}
