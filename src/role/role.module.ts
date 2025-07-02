import { Module } from "@nestjs/common"
import { RoleController } from "./role.controller"
import { RoleService } from "./role.service"

@Module({
  controllers: [RoleController],
  exports: [RoleService],
  providers: [RoleService],
})
export class RoleModule {}
