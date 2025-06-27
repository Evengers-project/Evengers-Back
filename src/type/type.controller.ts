import { BadRequestException, Body, ConflictException, Controller, Get, HttpCode, HttpStatus, Post, UseGuards } from "@nestjs/common"
import { ResponseObject } from "src/user/types"
import { CreateTypeDto } from "./dto/CreateTypeDto"
import { TypeService } from "./type.service"
import { RoleGuard } from "src/auth/guard/role.guard"
import { Public } from "src/utils/decorators/auth/public.decorator"

@Controller("admin/type")
//@UseGuards(RoleGuard)
export class TypeController {
  constructor(private readonly typeService: TypeService) {}

  @Public()
  @Get()
  async findAll() {
    const result: ResponseObject = await this.typeService.findAll()
    if (!result.success) {
      throw new BadRequestException(result.message)
    }
    return result.data
  }

  @Public()
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateTypeDto): Promise<void> {
    const result: ResponseObject = await this.typeService.create(dto)

    if (!result.success) {
      if (result.message === "TYPE_NAME_UNIQUE") {
        throw new ConflictException("Un type avec ce nom existe déjà")
      }
      throw new BadRequestException(result.message)
    }
  }
}
