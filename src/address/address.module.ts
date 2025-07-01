import { Module } from "@nestjs/common"
import { AddressService } from "./address.service"
import { AddressController } from "./address.controller"

@Module({
  exports: [AddressService],
  providers: [AddressService],
  controllers: [AddressController],
})
export class AddressModule {}
