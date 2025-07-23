import { Module } from "@nestjs/common"
import { AddressService } from "./address.service"
import { AddressController } from "./address.controller"
import { NatsModule } from "src/nats/nats.module"

@Module({
  imports: [NatsModule],
  exports: [AddressService],
  providers: [AddressService],
  controllers: [AddressController],
})
export class AddressModule {}
