import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"

import { UpdateRoleDto } from "./dto/UpdateRoleDto"
import { CreateRoleDto } from "./dto/CreateRoleDto"
import { Role } from "@prisma/client"

@Injectable()
export class RoleService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: number): Promise<Role> {
    return this.prisma.role.findUniqueOrThrow({ where: { id } })
  }

  async findAll(): Promise<Role[]> {
    return this.prisma.role.findMany()
  }

  async findByLevel(level: number): Promise<Role> {
    return this.prisma.role.findFirstOrThrow({ where: { level } })
  }

  async create(dto: CreateRoleDto): Promise<void> {
    await this.prisma.role.create({
      data: {
        name: dto.name,
        level: dto.level,
      },
    })
  }

  async update(id: number, data: UpdateRoleDto): Promise<void> {
    await this.prisma.role.update({ where: { id }, data })
  }

  // DELETE
}
