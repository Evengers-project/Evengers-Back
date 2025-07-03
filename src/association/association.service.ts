import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"
import { CreateAssociationDto } from "./dto/CreateAssociationDto"
import { UpdateAssociationDto } from "./dto/UpdateAssociationDto"

@Injectable()
export class AssociationService {
  constructor(private readonly prisma: PrismaService) {}

  async findOne(id: number): Promise<ResponseObject> {
    try {
      const association = await this.prisma.association.findUniqueOrThrow({ where: { id } })
      return { success: true, data: association }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async findAll(): Promise<ResponseObject> {
    try {
      const association = await this.prisma.association.findMany()
      return { success: true, data: association }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async create(dto: CreateAssociationDto): Promise<ResponseObject> {
    try {
      const association = await this.prisma.association.create({
        data: {
          name: dto.name,
          foundingDate: new Date(dto.foundingDate),
          email: dto.email,
          phone: dto.phone,
          description: dto.description,
          addressId: dto.addressId,
        },
      })
      return { success: true, data: association }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
  async update(id: number, data: UpdateAssociationDto): Promise<ResponseObject> {
    try {
      await this.prisma.association.update({ where: { id }, data })
      return { success: true, message: "association modifiée" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
