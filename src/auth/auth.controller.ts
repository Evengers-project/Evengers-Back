import {
  Controller,
  Post,
  Body,
  Req,
  UnauthorizedException,
  UseGuards,
  ConflictException,
  BadRequestException,
  HttpException,
  HttpStatus,
} from "@nestjs/common"
import { AuthService } from "./auth.service"
import { UserService } from "src/user/user.service"
import * as bcrypt from "bcrypt"
import { JwtService } from "@nestjs/jwt"
import { TokenType } from "@prisma/client"
import { Payload, RequestWithPayload, RequestWithPayloadAndRefresh } from "./types"
import { Algorithm } from "jsonwebtoken"
import { RefreshAuthGuard } from "./guard/refresh.guard"
import { Public } from "src/utils/decorators/auth/public.decorator"
import { UserDto } from "src/user/dto/UserDto"
import { ResetPasswordDto } from "./dto/resetPasswordDto"
import { ResponseObject } from "src/user/types"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { UserMailDto } from "./dto/userMailDto"
import { ResetTokenDto } from "./dto/resetTokenDto"
import { SendEmailDto } from "./dto/sendEmail"
import { NatsService } from "src/nats/nats.service"

@Controller("auth")
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
    private jwtService: JwtService,
    private readonly natsService: NatsService,
  ) {}

  @Public()
  @Post("register")
  async register(@Body() body: UserDto): Promise<{ message: string }> {
    // vérif que body.email existe pas déjà
    const foundUser = await this.userService.findByEmail(body.email)
    if (foundUser.success) throw new ConflictException("Email already exists")

    // insertion du user
    await this.userService.create(body)

    // TODO envoi du mail de confirmation

    // return du user
    return { message: "Register successfull" }
  }

  @Public()
  @Post("login")
  async login(@Body() body: UserDto): Promise<{ access_token: string; refresh_token: string }> {
    // verification que body.email existe en base
    const foundUser = await this.userService.findByEmail(body.email)
    if (!foundUser.success) throw new BadRequestException("Email doesn't exist")
    // verification que body.password = user.password
    const compare = await bcrypt.compare(body.password, foundUser.data.password)
    if (!compare) throw new BadRequestException("Credentials don't match")

    // Création payload
    const payload: Payload = { sub: foundUser.data.id, level: foundUser.data.role.level }

    // Création des token
    const refresh_token = await this.jwtService.signAsync(payload, {
      secret: process.env.REFRESH_SECRET_KEY,
      expiresIn: process.env.REFRESH_EXPIRE_TIME,
      algorithm: process.env.JWT_REFRESH_ALGO as Algorithm,
    })
    const access_token: string = await this.jwtService.signAsync(payload)

    // Insertion du refresh_token hashé dans la bdd
    await this.authService.createOrUpdateToken(
      { userId: foundUser.data.id, type: TokenType.REFRESH },
      {
        token: refresh_token,
        userId: foundUser.data.id,
        type: TokenType.REFRESH,
      },
    )

    return {
      access_token,
      refresh_token,
    }
  }

  @Public()
  @UseGuards(RefreshAuthGuard)
  @Post("refreshToken")
  async refreshToken(@Req() req: RequestWithPayloadAndRefresh): Promise<{ access_token: string; refresh_token: string }> {
    const { data: token } = await this.authService.getByUserId(req.user.sub)

    //verification que request.refresh est en db
    const compare = await bcrypt.compare(req.refreshToken, token.token)
    if (!compare) throw new UnauthorizedException("Bad refresh")

    // creation des jwts access et refresh
    // hash du refresh et stockage lié au user
    const payload: Payload = { sub: req.user.sub, level: req.user.level }

    const refresh_token = await this.jwtService.signAsync(payload, {
      secret: process.env.REFRESH_SECRET_KEY,
      expiresIn: process.env.REFRESH_EXPIRE_TIME,
      algorithm: process.env.JWT_REFRESH_ALGO as Algorithm,
    })
    const access_token = await this.jwtService.signAsync(payload)

    // hash du refresh et stockage lié à l'user
    await this.authService.createOrUpdateToken(
      { userId: req.user.sub, type: TokenType.REFRESH },
      {
        token: refresh_token,
        userId: req.user.sub,
        type: TokenType.REFRESH,
      },
    )
    // return des deux jwts
    return {
      access_token,
      refresh_token,
    }
  }

  @RoleLevel(10)
  @Post("password/reset")
  async resetPassword(@Body() body: ResetPasswordDto, @Req() req: RequestWithPayload): Promise<void> {
    if (body.actual_password === body.new_password)
      throw new HttpException("Le nouveau mot de passe ne doit pas identique à l'ancien", HttpStatus.BAD_REQUEST)
    if (body.confirm_password !== body.new_password) throw new HttpException("Les mots de passe doivent être identiques", HttpStatus.BAD_REQUEST)
    const result: ResponseObject = await this.authService.modifyPassword(req.user.sub, body.new_password)
    if (!result.success) throw new BadRequestException(result.message)
  }

  @RoleLevel(10)
  @Post("resetToken")
  async resetToken(@Body() body: UserMailDto): Promise<void> {
    const foundUser = await this.userService.findByEmail(body.email)
    if (!foundUser.success) throw new ConflictException("Email doesn't exist")
    const payload: Payload = { sub: foundUser.data.id, level: foundUser.data.role.level }
    const reset_token: string = await this.jwtService.signAsync(payload, { expiresIn: process.env.RESET_EXPIRE_TIME })
    const result: ResponseObject = await this.authService.createOrUpdateToken(
      { userId: foundUser.data.id, type: "RESET" },
      { token: reset_token, type: "RESET", userId: foundUser.data.id },
    )
    if (!result.success) throw new BadRequestException(result.message)
  }

  @Public()
  @Post("password/new")
  async modifyPassword(@Body() body: ResetTokenDto): Promise<void> {
    if (body.confirm_password !== body.password) throw new HttpException("Les mots de passe doivent être identiques", HttpStatus.BAD_REQUEST)
    const tokenAndUser: ResponseObject = await this.authService.getTokenAndUser(body.token)
    const result: ResponseObject = await this.authService.modifyPassword(tokenAndUser.data.userId, body.password)
    if (!result.success) throw new BadRequestException(result.message)
  }

  @Public()
  @Post("sendemail")
  async sendEmail(@Body() body: SendEmailDto): Promise<void> {
    const { recipients, templateId } = body
    await this.natsService.send("Email", { recipients, templateId })
  }
}
