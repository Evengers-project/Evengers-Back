import { IsNotEmpty, IsNumber, IsString } from "class-validator"

export class RoleCreateDto {
  @IsNotEmpty()
  @IsString()
  name: string

  @IsNotEmpty()
  @IsNumber()
  level: number
}
