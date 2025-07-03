import { Body, Controller, Post } from "@nestjs/common"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { CreateAddressDto } from "./dto/create-address.dto"
import { AddressService } from "./address.service"
import { CheckOwnership } from "src/utils/decorators/role/check-ownership.decorator"
@Controller("address")
export class AddressController {
  constructor(private readonly addressService: AddressService) {}

  @RoleLevel(20)
  @Post()
  async create(@Body() createAddressDto: CreateAddressDto): Promise<void> {
    await this.addressService.create(createAddressDto)
  }

  // @RoleLevel(20)
  // @CheckOwnership()
  // Update + delete
  // ne peut pas modif adresse des autres
}
