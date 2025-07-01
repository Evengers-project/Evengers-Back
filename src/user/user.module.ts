import { Module } from "@nestjs/common"
import { UserController } from "./user.controller"
import { UserService } from "./user.service"
import { EventModule } from "src/event/event.module"

@Module({
  exports: [UserService],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
