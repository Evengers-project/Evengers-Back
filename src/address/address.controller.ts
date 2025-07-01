import { Body, Controller, Post, Req } from "@nestjs/common"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { CreateAddressDto, CreateAddressDtoPayload } from "./dto/create-address.dto"
import { RequestWithPayload } from "src/auth/types"
import { AddressService } from "./address.service"
@Controller("address")
export class AddressController {
  constructor(private readonly addressService: AddressService) {}
  @Post()
  @RoleLevel(20)
  async create(@Body() createAddressDto: CreateAddressDto, @Req() req: RequestWithPayload): Promise<void> {
    const data: CreateAddressDtoPayload = {
      ...createAddressDto,
      userId: req.user.sub,
    }
    await this.addressService.create(data)
  }
}
