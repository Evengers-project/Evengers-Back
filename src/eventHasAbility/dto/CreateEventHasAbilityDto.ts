import { IsArray, IsNotEmpty, IsNumber } from "class-validator"

export class CreateEventHasAbilityDto {
  @IsArray()
  @IsNotEmpty()
  @IsNumber({}, { each: true })
  abilityIds: number[]
}
