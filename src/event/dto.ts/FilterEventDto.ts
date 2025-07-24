import { Type } from "class-transformer"
import { IsDateString, IsIn, IsInt, IsNumber, IsOptional } from "class-validator"

export class FilterEventDto {
  @IsOptional()
  @IsIn(["asc", "desc"])
  orderBy?: "asc" | "desc"

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  type?: number

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  organizer?: number

  @IsOptional()
  @IsDateString()
  startDate?: Date

  @IsOptional()
  @IsDateString()
  endDate?: Date
  
  //locationCoordinates: {type}

  @IsOptional()
  @IsNumber()
  radius: number

  //status?: 
}
