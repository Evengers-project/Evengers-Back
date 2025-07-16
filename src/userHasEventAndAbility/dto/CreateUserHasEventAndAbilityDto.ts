import { IsArray, IsNotEmpty, IsNumber, IsOptional, ValidateNested } from "class-validator"
import { Score } from "@prisma/client"
import { CreateEventHasAbilityDto } from "src/eventHasAbility/dto/CreateEventHasAbilityDto"
import { Type } from "class-transformer"

export class UserAbilityAssignment {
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
  score?: Score
}

export class CreateUserHasEventAndAbilityDto extends CreateEventHasAbilityDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UserAbilityAssignment)
  assignments: UserAbilityAssignment[]
}

//coucou
