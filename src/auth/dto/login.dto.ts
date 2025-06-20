import { IsNotEmpty, IsNumber } from "class-validator"
import { UserCreateDto } from "src/user/dto/user_create.dto"

export class LoginDto extends UserCreateDto {
  @IsNotEmpty()
  @IsNumber()
  roleId: number
}
