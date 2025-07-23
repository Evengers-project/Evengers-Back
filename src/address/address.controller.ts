import { Body, Controller, Post } from "@nestjs/common"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { CreateAddressDto } from "./dto/CreateAddressDto"
import { AddressService } from "./address.service"
import { firstValueFrom } from "rxjs"
import { NatsService } from "src/nats/nats.service"

@Controller("address")
export class AddressController {
  constructor(
    private readonly addressService: AddressService,
    private readonly natsService: NatsService,
  ) {}

  // FIND

  @RoleLevel(20)
  @Post()
  async create(@Body() createAddressDto: CreateAddressDto): Promise<void> {
    await this.addressService.create(createAddressDto)
  }

  // @RoleLevel(20)
  // @CheckOwnership()
  // UPDATE
  // ne peut pas modif adresse des autres

  // @RoleLevel(20)
  // @CheckOwnership()
  // DELETE
  // ne peut pas modif adresse des autres
}
