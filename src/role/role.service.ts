import { Injectable } from "@nestjs/common"
import { Prisma, Role } from "@prisma/client"
import { PrismaService } from "prisma/prisma.service"
import { CreateRoleDto } from "./dto/CreateRoleDto"
import { UpdateRoleDto } from "./dto/UpdateRoleDto"
import { ResponseObject } from "src/user/types"

@Injectable()
export class RoleService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: number): Promise<ResponseObject> {
    try {
      const role = await this.prisma.role.findUniqueOrThrow({ where: { id } })
      return { success: true, data: role }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async findAll(): Promise<ResponseObject> {
    try {
      const roles = await this.prisma.role.findMany()
      return { success: true, data: roles }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async create(dto: CreateRoleDto): Promise<ResponseObject> {
    try {
      const role = await this.prisma.role.create({
        data: {
          name: dto.name,
          level: dto.level,
        },
      })
      return { success: true, data: role }
    } catch (error) {
      return { success: false, message: error.message }
    }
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
