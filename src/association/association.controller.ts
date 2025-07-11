import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common"
import { AssociationService } from "./association.service"
import { CreateAssociationDto } from "./dto/CreateAssociationDto"
import { Association } from "@prisma/client"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { UpdateAssociationDto } from "./dto/UpdateAssociationDto"

@Controller("association")
export class AssociationController {
  constructor(private readonly associationService: AssociationService) {}

  //FIND ONE

  @RoleLevel(20)
  @Get()
  async findAll(): Promise<Association[]> {
    return this.associationService.findAll()
  }

  @RoleLevel(99) //+ rôle référente de l'association = Rolelevel précis
  @Post()
  async create(@Body() dto: CreateAssociationDto): Promise<void> {
    await this.associationService.create(dto)
  }

  @RoleLevel(99)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateAssociationDto): Promise<void> {
    await this.associationService.update(id, dto)
  }

  //DELETE
}
