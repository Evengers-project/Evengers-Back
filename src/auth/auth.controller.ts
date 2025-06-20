import { Body, Controller, HttpException, HttpStatus, Post, Req, UnauthorizedException, UseGuards } from "@nestjs/common"
import { AuthService } from "./auth.service"
import { UserService } from "src/user/user.service"
import * as bcrypt from "bcrypt"
import { LoginDto, RegisterDto } from "./auth.dto"
import { TokenType, User } from "@prisma/client"
import { JwtService } from "@nestjs/jwt"
import { Payload, RequestWithPayloadAndRefresh, ReturnToken } from "./types"
import { RefreshAuthGuard } from "./refresh.guard"
import { Public } from "src/utils/decorator/auth/public.decorator"

@Controller("auth")
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
    private jwtService: JwtService,
  ) {}

  @Public()
  @Post("register")
  async register(@Body() body: RegisterDto): Promise<{ user: User; message: string }> {
    //Vérif si utilisateur déjà existant
    const foundUser = await this.userService.getUserByEmail(body.email)
    if (foundUser) throw new HttpException("bad request", HttpStatus.BAD_REQUEST)

    //Hash du password via Bcrypt
    body.password = await bcrypt.hash(body.password, 10)

    //Ajout nouvel utilisateur
    const user = await this.userService.create({ ...body }, { id: 1 })

    return { user, message: "registered" }
  }

  @Public()
  @Post("login")
  async login(@Body() body: LoginDto): Promise<ReturnToken> {
    //Vérif si utilisateur déjà existant
    const foundUser = await this.userService.getUserByEmail(body.email)
    if (!foundUser) throw new HttpException("bad request", HttpStatus.BAD_REQUEST)

    //Vérif password avec Bcrypt
    const compare = await bcrypt.compare(body.password, foundUser.password)
    if (!compare) throw new HttpException("credentials don't match", HttpStatus.BAD_REQUEST)

    //Création du Payload
    const payload: Payload = { sub: foundUser.id }

    //Création du RefreshToken
    const refresh_token = await this.jwtService.signAsync(payload, {
      secret: process.env.REFRESH_SECRET_KEY,
      expiresIn: process.env.REFRESH_EXPIRE_TIME,
    })

    //Vérif si déjà un RefreshToken existant / Oui = Modif / Non = Création
    await this.authService.createOrUpdateToken(
      { userId: foundUser.id, type: TokenType.REFRESH },
      {
        token: await bcrypt.hash(refresh_token, 10),
        userId: foundUser.id,
        type: TokenType.REFRESH,
      },
    )
    //Création et return token_access + refresh token
    return {
      access_token: await this.jwtService.signAsync(payload, {
        algorithm: "HS256",
      }),
      refresh_token,
    }
  }

  @Post("refreshToken")
  @UseGuards(RefreshAuthGuard)
  async refreshToken(@Req() req: RequestWithPayloadAndRefresh): Promise<ReturnToken> {
    //Vérif si l'utilisateur a un token en db
    const token = await this.authService.getTokenByUserId(req.user.sub)
    if (!token) throw new UnauthorizedException("bad refresh")

    //Vérif que le token corespond bien a celui envoyé
    const compare = await bcrypt.compare(req.refreshToken, token.token)
    if (!compare) throw new UnauthorizedException("bad refresh")

    //Création du payload
    const payload: Payload = { sub: req.user.sub }

    //Création du RefreshToken
    const refresh_token = await this.jwtService.signAsync(payload, {
      secret: process.env.REFRESH_SECRET_KEY,
      expiresIn: process.env.REFRESH_EXPIRE_TIME,
    })

    await this.authService.createOrUpdateToken(
      { userId: req.user.sub, type: TokenType.REFRESH },
      {
        token: await bcrypt.hash(refresh_token, 10),
        userId: req.user.sub,
        type: TokenType.REFRESH,
      },
    )

    return {
      access_token: await this.jwtService.signAsync(payload, {
        algorithm: "HS256",
      }),
      refresh_token,
    }
  }
}
