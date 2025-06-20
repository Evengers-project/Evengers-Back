import { Module } from "@nestjs/common"
import { AuthController } from "./auth.controller"
import { UserModule } from "src/user/user.module"
import { JwtModule } from "@nestjs/jwt"
import { AuthService } from "./auth.service"
import { Algorithm } from "jsonwebtoken"

@Module({
  imports: [
    UserModule,
    JwtModule.register({
      global: true,
      secret: process.env.SECRET_KEY,
      signOptions: {
        expiresIn: process.env.ACCESS_EXPIRE_TIME,
        algorithm: process.env.JWT_REFRESH_ALGO as Algorithm,
      },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
