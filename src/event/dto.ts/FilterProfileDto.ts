import { Transform } from "class-transformer"
import { IsArray, IsIn, IsInt, IsOptional } from "class-validator"

export class FilterProfileDto {
  @IsOptional()
  @IsIn(["asc", "desc"])
  orderByTitle: "asc" | "desc"

  @IsOptional()
  @IsArray()
  @Transform(({ value }) => (Array.isArray(value) ? value.map(Number) : [Number(value)]))
  @IsInt({ each: true })
  role: number[]
}
