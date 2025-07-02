import { Module } from "@nestjs/common"
import { ProfileService } from "./profile.service"
import { ProfileController } from "./profile.controller"
import { UserhasabilityModule } from "src/userhasability/userhasability.module"
import { UserhasassociationModule } from "src/userhasassociation/userhasassociation.module"
import { EventModule } from "src/event/event.module"
import { AbilityModule } from "src/ability/ability.module"
import { UserModule } from "src/user/user.module"
import { AddressModule } from "src/address/address.module"

@Module({
  imports: [UserhasabilityModule, UserhasassociationModule, EventModule, AbilityModule, UserModule, AddressModule],
  providers: [ProfileService],
  controllers: [ProfileController],
})
export class ProfileModule {}
