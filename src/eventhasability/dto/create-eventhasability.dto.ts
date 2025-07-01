import { IsArray, IsNotEmpty, IsNumber } from "class-validator"

export class CreateEventHasAbilityDto {
  @IsNumber()
  @IsNotEmpty()
  eventId: number
  @IsArray()
  @IsNotEmpty()
  abilityId: number[]
}
