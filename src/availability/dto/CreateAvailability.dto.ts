import { IsDateString, IsNotEmpty, IsNumber } from "class-validator"

export class CreateAvailabilityDto {
  @IsDateString()
  @IsNotEmpty()
  startDate: Date

  @IsDateString()
  @IsNotEmpty()
  endDate: Date

  @IsNumber()
  @IsNotEmpty()
  associationId: number
}

export class CreateAvailabilityDtoPayload extends CreateAvailabilityDto {
  @IsNumber()
  @IsNotEmpty()
  userId: number
}
