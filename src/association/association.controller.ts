import { BadRequestException, Body, Controller, Get, Post } from "@nestjs/common"
import { AssociationService } from "./association.service"
import { ResponseObject } from "src/user/types"
import { CreateAssociationDto } from "./dto/CreateAssociationDto"
import { Association } from "@prisma/client"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"

@Controller("association")
export class AssociationController {
  constructor(private readonly associationService: AssociationService) {}

  @RoleLevel(99)
  @Get()
  async findAll(): Promise<Association[]> {
    const result: ResponseObject = await this.associationService.findAll()
    if (!result.success) throw new BadRequestException(result.message)
    return result.data
  }

  @RoleLevel(99)
  @Post()
  async create(@Body() dto: CreateAssociationDto): Promise<void> {
    const result: ResponseObject = await this.associationService.create(dto)
    if (!result.success) throw new BadRequestException(result.message)
  }
}
