import { Module } from "@nestjs/common"
import { AssociationService } from "./association.service"
import { AssociationController } from "./association.controller"

@Module({
  providers: [AssociationService],
  exports: [AssociationService],
  controllers: [AssociationController],
})
export class AssociationModule {}
