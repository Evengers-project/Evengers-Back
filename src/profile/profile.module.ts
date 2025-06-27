import { Module } from "@nestjs/common"
import { ProfileService } from "./profile.service"
import { ProfileController } from "./profile.controller"
import { UserhasabilityModule } from "src/userhasability/userhasability.module"
import { AddressService } from "src/address/address.service"

@Module({
  imports: [UserhasabilityModule],
  providers: [ProfileService, AddressService],
  controllers: [ProfileController],
})
export class ProfileModule {}
