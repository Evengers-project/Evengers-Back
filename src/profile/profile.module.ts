import { Module } from "@nestjs/common"
import { ProfileService } from "./profile.service"
import { ProfileController } from "./profile.controller"
import { UserHasAbilityModule } from "src/userHasAbility/userHasAbility.module"
import { EventModule } from "src/event/event.module"
import { AbilityModule } from "src/ability/ability.module"
import { UserModule } from "src/user/user.module"
import { AddressModule } from "src/address/address.module"
import { UserHasAssociationModule } from "src/userHasAssociation/userHasAssociation.module"
import { RoleModule } from "src/role/role.module"

@Module({
  imports: [UserHasAbilityModule, UserHasAssociationModule, EventModule, AbilityModule, UserModule, AddressModule, RoleModule],
  providers: [ProfileService],
  controllers: [ProfileController],
})
export class ProfileModule {}
