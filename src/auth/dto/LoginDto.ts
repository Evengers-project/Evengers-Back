import { IsNotEmpty, IsNumber } from "class-validator"
import { CreateUserDto } from "src/user/dto/CreateUserDto"

export class LoginDto extends CreateUserDto {
  @IsNotEmpty()
  @IsNumber()
  roleId: number
}
