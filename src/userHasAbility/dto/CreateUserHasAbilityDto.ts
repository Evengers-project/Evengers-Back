import { IsBoolean, IsNotEmpty, IsNumber } from "class-validator"

export class CreateUserHasAbilityDto {
  @IsNumber()
  @IsNotEmpty()
  userId: number

  @IsNumber()
  @IsNotEmpty()
  abilityId: number

  @IsNumber()
  @IsNotEmpty()
  averageScore: number

  @IsBoolean()
  @IsNotEmpty()
  isChoosen: boolean
}
//coucou
