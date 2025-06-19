import { IsNotEmpty } from "class-validator"
import { UserBaseDto } from "./user.base.dto"

export class RegisterDto extends UserBaseDto {
  @IsNotEmpty()
  roleId: number
}
