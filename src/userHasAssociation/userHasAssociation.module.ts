import { Module } from "@nestjs/common"
import { UserHasAssociationService } from "./userHasAssociation.service"
import { UserHasAssociationController } from "./userHasAssociation.controller"

@Module({
  exports: [UserHasAssociationService],
  providers: [UserHasAssociationService],
  controllers: [UserHasAssociationController],
})
export class UserHasAssociationModule {}
