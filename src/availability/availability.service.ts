import { Injectable } from "@nestjs/common"
import { CreateAvailabilityDto, CreateAvailabilityDtoPayload } from "./dto/create-availability.dto"
import { UpdateAvailabilityDto } from "./dto/update-availability.dto"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"

@Injectable()
export class AvailabilityService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createAvailabilityDto: CreateAvailabilityDtoPayload): Promise<ResponseObject> {
    try {
      await this.prisma.availability.create({ data: createAvailabilityDto })
      return { success: true, message: "date ajoutée à l'utilisateur" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  findAll() {
    return `This action returns all availability`
  }

  findOne(id: number) {
    return `This action returns a #${id} availability`
  }

  update(id: number, updateAvailabilityDto: UpdateAvailabilityDto) {
    return `This action updates a #${id} availability`
  }

  async remove(id: number): Promise<ResponseObject> {
    try {
      await this.prisma.availability.delete({ where: { id } })
      return { success: true, message: "date retirée à l'utilisateur" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
