import { Body, Controller, HttpException, HttpStatus, Post, Req, UseGuards } from "@nestjs/common"
import { RegisterDto } from "../dtos/register.dto"
import { TokenType, User } from "@prisma/client"
import { UserService } from "src/user/user.service"
import * as bcrypt from "bcrypt"
import { ConfigService } from "@nestjs/config"
import { JwtService } from "@nestjs/jwt"
import { LoginDto } from "src/dtos/login.dto"
import { Payload, RequestWithPayloadAndRefresh } from "./types"
import { AuthService } from "./auth.service"
import { RefreshAuthGuard } from "./refresh.guard"

@Controller("auth")
export class AuthController {
  private readonly saltRounds: number

  constructor(
    private readonly userService: UserService,
    private readonly configService: ConfigService,
    private readonly authService: AuthService,
    private jwtService: JwtService,
  ) {
    this.saltRounds = parseInt(this.configService.get<string>("SALT_ROUNDS") || "10", 10)
  }

  @Post("register")
  async register(@Body() body: RegisterDto): Promise<{ user: User; message: string }> {
    //verification que body.email existe pas déjà ?
    const existingUser = await this.userService.findByEmail(body.email)

    // foundUser !== undefined || foudnUser!== null  || foundUser === 1 ||  foundUser === true
    if (existingUser) throw new HttpException("Inscription impossible", HttpStatus.BAD_REQUEST)

    //hash du password
    //bcrypt | argon2 : plus précis dans le hachage que bcrypt

    body.password = await bcrypt.hash(body.password, this.saltRounds)

    //insertion du user
    const user = await this.userService.create(body)

    return { user, message: "Inscription réussite" }
  }

  @Post("login")
  async login(@Body() body: LoginDto): Promise<{ access_token: string; refresh_token: string }> {
    // verification que body.email existe en base
    const existingUser = await this.userService.findByEmail(body.email)

    // foundUser === undefined || foudnUser=== null  || foundUser === 0 ||  foundUser === false
    if (!existingUser) throw new HttpException("Connexion impossible", HttpStatus.BAD_REQUEST)

    // verification que body.password = user.password
    const compare = await bcrypt.compare(body.password, existingUser.password)

    //test de la comparaison
    if (!compare) throw new HttpException("credentials don't match", HttpStatus.BAD_REQUEST)
    // creation payload
    const payload: Payload = { sub: existingUser.id }
    // creation refresh
    const refresh_token = await this.jwtService.signAsync(payload, {
      secret: process.env.REFRESH_SECRET_KEY,
      expiresIn: process.env.R,
    })
    // hash du refresh et stockage lié à l'user
    await this.authService.createOrUpdateToken(
      { userId: existingUser.id, type: TokenType.REFRESH },
      { token: await bcrypt.hash(refresh_token, 10), userId: existingUser.id, type: TokenType.REFRESH },
    )

    // return des deux jwts

    return {
      //creation et retour du jwt  // on précise l'algorithme à utiliser ( on peut le faire dans le guard aussi)
      access_token: await this.jwtService.signAsync(payload, {
        algorithm: "HS256",
      }),
      refresh_token,
    }
  }

  @Post("refreshToken")
  //guard pour protéger la route
  @UseGuards(RefreshAuthGuard)
  async refreshToken(@Req() req: RequestWithPayloadAndRefresh) {
    const token = await this.authService.getTokenByUserId(req.user.sub)

    //vérification que request.refresh est en db
    const compare = await bcrypt.compare(req.refreshToken, token.token)
    if (!compare) throw new HttpException("credentials don't match", HttpStatus.BAD_REQUEST)

    const payload: Payload = { sub: req.user.sub }
    //création des jwts access et refresh
    const refresh_token = await this.jwtService.signAsync(payload, {
      secret: process.env.REFRESH_SECRET_KEY,
      expiresIn: "1h",
    })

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
      //creation et retour du jwt   // on précise l'algorithme à utiliser (on peut le faire dans le guard aussi)
      access_token: await this.jwtService.signAsync(payload, {
        algorithm: "HS256",
      }),
      refresh_token,
    }
  }
}
