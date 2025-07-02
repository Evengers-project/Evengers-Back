import { Body, Controller, Post } from "@nestjs/common"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { CreateAddressDto } from "./dto/create-address.dto"
import { AddressService } from "./address.service"
@Controller("address")
export class AddressController {
  constructor(private readonly addressService: AddressService) {}
  @Post()
  @RoleLevel(20)
  async create(@Body() createAddressDto: CreateAddressDto): Promise<void> {
    await this.addressService.create(createAddressDto)
  }
}
