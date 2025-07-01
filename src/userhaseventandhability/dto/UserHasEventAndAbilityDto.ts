import { IsNotEmpty, IsNumber, IsOptional } from "class-validator"
import { Score } from "@prisma/client"
import { EventHasAbilityDto } from "src/eventhasability/dto/EventHasAbilityDto"

export class UserHasEventAndAbilityDto extends EventHasAbilityDto {

  @IsNumber()
  @IsNotEmpty()
  userId: number

  @IsNumber()
  @IsNotEmpty()
  availabilityId: number

  @IsOptional()
  score: Score
}
