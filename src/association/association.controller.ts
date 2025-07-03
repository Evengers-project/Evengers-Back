import { BadRequestException, Body, Controller, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common"
import { AssociationService } from "./association.service"
import { ResponseObject } from "src/user/types"
import { CreateAssociationDto } from "./dto/CreateAssociationDto"
import { Association } from "@prisma/client"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { UpdateAssociationDto } from "./dto/UpdateAssociationDto"

@Controller("association")
export class AssociationController {
  constructor(private readonly associationService: AssociationService) {}

  @RoleLevel(20)
  @Get()
  async findAll(): Promise<Association[]> {
    const result: ResponseObject = await this.associationService.findAll()
    if (!result.success) throw new BadRequestException(result.message)
    return result.data
  }

  @RoleLevel(99) //+ rôle référente de l'association = Rolelevel précis
  @Post()
  async create(@Body() dto: CreateAssociationDto): Promise<void> {
    const result: ResponseObject = await this.associationService.create(dto)
    if (!result.success) throw new BadRequestException(result.message)
  }

  @RoleLevel(99)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateAssociationDto): Promise<void> {
    const result: ResponseObject = await this.associationService.update(id, dto)
    if (!result.success) throw new BadRequestException(result.message)
    return result.data
  }
}
