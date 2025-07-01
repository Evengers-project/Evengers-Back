import { IsNotEmpty, IsNumber } from "class-validator"

export class EventHasAbilityDto {

  @IsNumber()
  @IsNotEmpty()
  abilityId: number

  @IsNumber()
  @IsNotEmpty()
  eventId: number
}