import { IsNotEmpty, IsNumber } from "class-validator"

export class CreateUserhasEventDto {
  @IsNumber()
  @IsNotEmpty()
  userId: number

  @IsNumber()
  @IsNotEmpty()
  eventId: number
}

//coucou
