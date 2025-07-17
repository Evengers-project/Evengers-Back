import { Module } from "@nestjs/common"
import { AssociationService } from "./association.service"
import { AssociationController } from "./association.controller"
import { AddressModule } from "src/address/address.module"

@Module({
  imports: [AddressModule],
  providers: [AssociationService],
  exports: [AssociationService],
  controllers: [AssociationController],
})
export class AssociationModule {}
