import { IsArray, IsEmail, IsNotEmpty, IsString } from "class-validator"

export class SendEmailDto {
  @IsArray()
  @IsEmail({}, { each: true })
  recipients: string[]

  @IsString()
  @IsNotEmpty()
  templateId: string
}
