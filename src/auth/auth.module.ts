import { Module } from "@nestjs/common"
import { AuthController } from "./auth.controller"
import { AuthService } from "./auth.service"
import { JwtModule } from "@nestjs/jwt"
import { UserModule } from "src/user/user.module"
import { Algorithm } from "jsonwebtoken"
import { NatsModule } from "src/nats/nats.module"
@Module({
  imports: [
    UserModule,
    NatsModule,
    JwtModule.register({
      global: true,
      secret: process.env.SECRET_KEY,
      signOptions: {
        expiresIn: process.env.ACCESS_EXPIRE_TIME,
        algorithm: process.env.JWT_ACCESS_ALGO as Algorithm,
      },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
