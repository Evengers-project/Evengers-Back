import { $Enums } from "@prisma/client"
import { IsEnum, IsNotEmpty, IsString, MaxLength } from "class-validator"

export class CreateNotificationDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(40)
  name: string

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  description: string

  @IsEnum($Enums.Priority)
  priority: $Enums.Priority

  @IsEnum($Enums.NotificationType)
  @IsNotEmpty()
  type: $Enums.NotificationType
}
