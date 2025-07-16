import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { CreateAvailabilityDtoPayload } from "./dto/CreateAvailability.dto"
import { Availability } from "@prisma/client"

@Injectable()
export class AvailabilityService {
  constructor(private readonly prisma: PrismaService) {}

  async findOne(id: number): Promise<Availability> {
    return this.prisma.availability.findUniqueOrThrow({ where: { id } })
  }

  //FIND ALL

  async create(data: CreateAvailabilityDtoPayload): Promise<Availability> {
    return this.prisma.availability.create({ data })
  }

  async remove(id: number): Promise<void> {
    await this.prisma.availability.delete({ where: { id } })
  }

  // DELETE
}
