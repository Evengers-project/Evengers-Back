import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { RoleCreateDto } from "./dto/role_create.dto"
import { Role } from "@prisma/client"

@Injectable()
export class RoleService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: RoleCreateDto): Promise<Role | null> {
    return this.prisma.role.create({ data })
  }
}
