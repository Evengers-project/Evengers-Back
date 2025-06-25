import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator"

export class UpdateProfileDto {
  firstname: string
  lastname: string
  birthdate: Date
  phone: string
  profilePicture: string
  
}