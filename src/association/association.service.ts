import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { CreateAssociationDtoPayload } from "./dto/CreateAssociationDto"
import { UpdateAssociationDto } from "./dto/UpdateAssociationDto"
import { Association } from "@prisma/client"

@Injectable()
export class AssociationService {
  constructor(private readonly prisma: PrismaService) {}

  async findOne(id: number): Promise<Association> {
    return this.prisma.association.findUniqueOrThrow({ where: { id } })
  }

  async findAll(): Promise<Association[]> {
    return this.prisma.association.findMany()
  }

  async create(dto: Omit<CreateAssociationDtoPayload, "location" | "city" | "country" | "latitude" | "longitude" | "zipCode">): Promise<void> {
    await this.prisma.association.create({
      data: {
        name: dto.name,
        foundingDate: new Date(dto.foundingDate),
        email: dto.email,
        phone: dto.phone,
        description: dto.description,
        addressId: dto.addressId,
      },
    })
  }

  async update(id: number, data: UpdateAssociationDto): Promise<void> {
    await this.prisma.association.update({ where: { id }, data })
  }

  // DELETE
}
