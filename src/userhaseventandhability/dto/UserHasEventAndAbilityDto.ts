import { IsNotEmpty, IsNumber, IsOptional } from "class-validator"
import { Score } from "@prisma/client"

export class UserHasEventAndAbilityDto {
  @IsNumber()
  @IsNotEmpty()
  eventId: number

  @IsNumber()
  @IsNotEmpty()
  userId: number

  @IsNumber()
  @IsNotEmpty()
  abilityId: number

  @IsNumber()
  @IsNotEmpty()
  availabilityId: number

  @IsOptional()
  score: Score
}
