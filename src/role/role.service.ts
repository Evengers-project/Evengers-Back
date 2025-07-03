import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"
import { UpdateRoleDto } from "./dto/UpdateRoleDto"
import { CreateRoleDto } from "./dto/CreateRoleDto"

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

  async update(id: number, data: UpdateRoleDto): Promise<ResponseObject> {
    try {
      await this.prisma.role.update({ where: { id }, data })
      return { success: true, message: "rôle modifié" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
