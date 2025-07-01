import { Injectable } from "@nestjs/common"
import { Prisma, Role } from "@prisma/client"
import { PrismaService } from "prisma/prisma.service"
import { CreateRoleDto } from "./dto/CreateRoleDto"
import { UpdateRoleDto } from "./dto/UpdateRoleDto"

@Injectable()
export class RoleService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: Prisma.RoleWhereUniqueInput): Promise<Role | null> {
    return this.prisma.role.findUnique({ where: id })
  }

  async findAll(): Promise<Role[]> {
    return this.prisma.role.findMany()
  }

  async create(data: CreateRoleDto) {
    return this.prisma.role.create({ data })
  }

  async update(id: number, data: UpdateRoleDto): Promise<Role> {
    return this.prisma.role.update({
      where: { id },
      data,
    })
  }

  async delete(id: number) {
    return this.prisma.role.delete({ where: { id } })
  }
}
