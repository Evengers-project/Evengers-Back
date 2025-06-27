import { Injectable, Post, Req } from "@nestjs/common"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { CreateAddressDto } from "./dto/create-address.dto"
import { RequestWithPayload } from "src/auth/types"

@Injectable()
export class AddressService {
  constructor(private readonly addressService: AddressService) {}

  @Post()
  @RoleLevel(20)
  async create(@Body() createAddressDto: CreateAddressDto, @Req() req: RequestWithPayload): Promise<void> {
    const data: CreateProfileDtoPayload = {
      ...createAddressDto,
      userId: req.user.sub,
    }
    await this.add.create(data)
  }
}
