import { Body, Controller, HttpException, HttpStatus, Post, Req, UseGuards } from "@nestjs/common"
import { UserService } from "src/user/user.service"
import { AuthService } from "./auth.service"
import { UserCreateDto } from "../user/dto/user_create.dto"
import * as bcrypt from "bcrypt"
import { JwtService } from "@nestjs/jwt"
import { TokenType } from "@prisma/client"
import { LoginDto } from "./dto/login.dto"
import { RefreshAuthGuard } from "./refresh.guard"
import { Payload, RequestWithPayloadAndRefresh } from "./types"
import { Public } from "src/utils/decorators/auth/public.decorator"
import { Algorithm } from "jsonwebtoken"
@Controller("auth")
export class AuthController {
  constructor(
    private readonly userService: UserService,
    private readonly authService: AuthService,
    private readonly jwtService: JwtService,
  ) {}
  @Public()
  @Post("login")
  async login(@Body() body: UserCreateDto): Promise<{ access_token: string; refresh_token: string }> {
    //vérifier si l'utilisateur n'est pas déjà inscrit
    const foundUser = await this.userService.findByEmail(body.email)
    if (!foundUser) throw new HttpException("Bad Request", HttpStatus.BAD_REQUEST)
    // comparer le mot de passe
    const compare = await bcrypt.compare(body.password, foundUser.password)
    if (!compare) throw new HttpException("credentials don't match", HttpStatus.BAD_REQUEST)
    //signer le refresh et l'access token
    const payload: Payload = { id: foundUser.id, roleId: foundUser.roleId }
    const refresh_token = await this.jwtService.signAsync(payload, {
      secret: process.env.REFRESH_SECRET_KEY,
      expiresIn: process.env.EXPIRES_REFRESH_TOKEN,
      algorithm: process.env.JWT_REFRESH_ALGO as Algorithm,
    })
    await this.authService.createOrUpdateToken(
      { userId: foundUser.id, type: TokenType.REFRESH },
      { token: await bcrypt.hash(refresh_token, 10), userId: foundUser.id, type: TokenType.REFRESH },
    )
    return {
      access_token: await this.jwtService.signAsync(payload),
      refresh_token,
    }
  }
  @Public()
  @Post("register")
  async register(@Body() body: UserCreateDto): Promise<{ user: UserCreateDto; message: string }> {
    //vérifier si l'utilisateur est déjà inscrit
    const foundUser = await this.userService.findByEmail(body.email)
    if (foundUser) throw new HttpException("Bad Request", HttpStatus.BAD_REQUEST)
    //hasher son mot de passe
    body.password = await bcrypt.hash(body.password, 10)
    const userPayload: LoginDto = {
      ...body,
      roleId: 1,
    }
    //créer l'utilisateur
    const user = await this.userService.create(userPayload)
    return { user, message: "Utilisateur inscrit" }
  }

  @Post("refresh")
  @UseGuards(RefreshAuthGuard)
  async refreshToken(@Req() req: RequestWithPayloadAndRefresh) {
    const token = await this.authService.getUserById(req.user.id)
    const compare = await bcrypt.compare(req.refresh_token, token.token)
    if (!compare) throw new HttpException("Bad refresh", HttpStatus.BAD_REQUEST)
    const payload: Payload = { id: req.user.id, roleId: req.user.roleId }
    const refresh_token = await this.jwtService.signAsync(payload, {
      secret: process.env.REFRESH_SECRET_KEY,
      expiresIn: process.env.EXPIRES_REFRESH_TOKEN,
    })
    await this.authService.createOrUpdateToken(
      { userId: req.user.id, type: TokenType.REFRESH },
      {
        token: await bcrypt.hash(refresh_token, 10),
        userId: req.user.id,
        type: TokenType.REFRESH,
      },
    )
    return {
      access_token: await this.jwtService.signAsync(payload, { algorithm: "HS256" }),
      refresh_token,
    }
  }
}
