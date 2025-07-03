import { Injectable } from "@nestjs/common"
import { Prisma, Role } from "@prisma/client"
import { PrismaService } from "prisma/prisma.service"
import { CreateOrUpdateRoleDto } from "./dto/CreateOrUpdateRoleDto"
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

  async create(dto: CreateOrUpdateRoleDto): Promise<ResponseObject> {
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

  async update(id: number, data: CreateOrUpdateRoleDto): Promise<ResponseObject> {
    try {
      await this.prisma.role.update({ where: { id }, data })
      return { success: true, message: "rôle modifié" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
