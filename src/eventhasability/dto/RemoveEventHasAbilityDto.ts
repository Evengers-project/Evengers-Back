import { IsNotEmpty, IsNumber } from "class-validator"

export class RemoveEventHasAbilityDto {

  @IsNumber()
  @IsNotEmpty()
  abilityId: number

  @IsNumber()
  @IsNotEmpty()
  eventId: number
}