import { Controller, Post, Body, Req, UnauthorizedException, UseGuards, ConflictException, BadRequestException } from "@nestjs/common"
import { AuthService } from "./auth.service"
import { UserService } from "src/user/user.service"
import { LoginDto, RegisterDto } from "./dto/authDto"
import * as bcrypt from "bcrypt"
import { JwtService } from "@nestjs/jwt"
import { TokenType, User } from "@prisma/client"
import { Payload, RequestWithPayloadAndRefresh } from "./types"
import { Algorithm } from "jsonwebtoken"
import { RefreshAuthGuard } from "./refresh.guard"
import { Public } from "src/utils/decorators/auth/public.decorator"
@Controller("auth")
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
    private jwtService: JwtService,
  ) {}

  @Public()
  @Post("register")
  async register(@Body() body: RegisterDto): Promise<{ message: string }> {
    // vérif que body.email existe pas déjà
    const foundUser = await this.userService.getByEmail(body.email)
    if (foundUser) throw new ConflictException("Email already exists")

    // hash du password
    body.password = await bcrypt.hash(body.password, 10)

    // insertion du user
    await this.userService.create(body)

    // TODO envoi du mail de confirmation

    // return du user
    return { message: "Register successfull" }
  }
  @Public()
  @Post("login")
  async login(@Body() body: LoginDto): Promise<{ access_token: string; refresh_token: string }> {
    // verification que body.email existe en base
    const foundUser = await this.userService.getByEmail(body.email)
    if (!foundUser) throw new BadRequestException("email doesn't exist")
    //const { password, ...user } = foundUser

    // verification que body.password = user.password
    const compare = await bcrypt.compare(body.password, foundUser.password)
    if (!compare) throw new BadRequestException("Credentials don't match")

    // Création payload
    const payload: Payload = { sub: foundUser.id, roleId: foundUser.roleId }

    // Création des token
    const refresh_token = await this.jwtService.signAsync(payload, {
      secret: process.env.REFRESH_SECRET_KEY,
      expiresIn: process.env.REFRESH_EXPIRE_TIME,
      algorithm: process.env.JWT_REFRESH_ALGO as Algorithm,
    })
    const access_token: string = await this.jwtService.signAsync(payload)

    // Insertion du refresh_token hashé dans la bdd
    await this.authService.createOrUpdateToken(
      { userId: foundUser.id, type: TokenType.REFRESH },
      {
        token: await bcrypt.hash(refresh_token, 10),
        userId: foundUser.id,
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
    const token = await this.authService.getByUserId(req.user.sub)

    //verification que request.refresh est en db
    const compare = await bcrypt.compare(req.refreshToken, token.token)
    if (!compare) throw new UnauthorizedException("bad refresh")

    // creation des jwts access et refresh
    // hash du refresh et stockage lié au user
    const payload: Payload = { sub: req.user.sub, roleId: req.user.roleId }

    const refresh_token = await this.jwtService.signAsync(payload, {
      secret: process.env.REFRESH_SECRET_KEY,
      expiresIn: process.env.REFRESH_EXPIRE_TIME,
    })
    const access_token = await this.jwtService.signAsync(payload, { algorithm: process.env.JWT_REFRESH_ALGO as Algorithm })

    // hash du refresh et stockage lié à l'user
    await this.authService.createOrUpdateToken(
      { userId: req.user.sub, type: TokenType.REFRESH },
      {
        token: await bcrypt.hash(refresh_token, 10),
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
}
