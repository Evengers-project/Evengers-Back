import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common"
import { AssociationService } from "./association.service"
import { CreateAssociationDto, CreateAssociationDtoPayload } from "./dto/CreateAssociationDto"
import { Association } from "@prisma/client"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { UpdateAssociationDto } from "./dto/UpdateAssociationDto"
import { AddressService } from "src/address/address.service"

@Controller("association")
export class AssociationController {
  constructor(
    private readonly associationService: AssociationService,
    private readonly addressService: AddressService,
  ) {}

  //FIND ONE

  @RoleLevel(20)
  @Get()
  async findAll(): Promise<Association[]> {
    return this.associationService.findAll()
  }

  @RoleLevel(99) //+ rôle référente de l'association = Rolelevel précis
  @Post()
  async create(@Body() dto: CreateAssociationDto): Promise<void> {
    const { location, city, country, latitude, longitude, zipCode, ...new_data } = dto
    const dataAddress = await this.addressService.create({ location, city, country, latitude, longitude, zipCode })
    const data: Omit<CreateAssociationDtoPayload, "location" | "city" | "country" | "latitude" | "longitude" | "zipCode"> = {
      ...new_data,
      addressId: dataAddress.id,
    }
    await this.associationService.create(data)
  }

  @RoleLevel(99)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateAssociationDto): Promise<void> {
    await this.associationService.update(id, dto)
  }

  //DELETE
}
