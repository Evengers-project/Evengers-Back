import { IsArray, IsDateString, IsIn, IsNumber, IsOptional } from "class-validator"

export class FilterEventDto {
  @IsOptional()
  @IsIn(["asc", "desc"])
  orderBy?: "asc" | "desc"

  @IsOptional()
  @IsNumber()
  type?: number

  @IsOptional()
  @IsNumber()
  organizer?: number

  @IsOptional()
  @IsDateString()
  startDate?: Date

  @IsOptional()
  @IsDateString()
  endDate?: Date

  //status?: 
}
