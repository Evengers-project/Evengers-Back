import { BadRequestException, Body, ConflictException, Controller, Get, Post } from "@nestjs/common"
import { AssociationService } from "./association.service"
import { ResponseObject } from "src/user/types"
import { CreateAssociationDto } from "./dto/CreateAssociationDto"
import { Public } from "src/utils/decorators/auth/public.decorator"
import { Association } from "@prisma/client"

@Controller("admin/association")
//@UseGuards(RoleGuard)
export class AssociationController {
  constructor(private readonly associationService: AssociationService) {}

  @Public()
  @Get()
  async findAll(): Promise<Association[]> {
    const result: ResponseObject = await this.associationService.findAll()
    if (!result.success) throw new BadRequestException(result.message)
    return result.data
  }

  @Public()
  @Post()
  async create(@Body() dto: CreateAssociationDto): Promise<void> {
    const result: ResponseObject = await this.associationService.create(dto)
    if (!result.success) throw new BadRequestException(result.message)
  }
}
