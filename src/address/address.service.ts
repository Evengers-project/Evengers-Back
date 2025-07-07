import { Injectable } from "@nestjs/common"
import { CreateAddressDto } from "./dto/CreateAddressDto"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"
import { UpdateAddressDto } from "./dto/UpdateAddressDto"

@Injectable()
export class AddressService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateAddressDto): Promise<ResponseObject> {
    try {
      const dataAddress = await this.prisma.address.create({ data })
      return { success: true, message: "adresse crée pour le profil de l'utilisateur", data: dataAddress }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async update(id: number, data: UpdateAddressDto): Promise<ResponseObject> {
    await this.prisma.address.update({ where: { id }, data })
    return { success: true, message: "Adresse mise à jour" }
  }

  async find(id: number): Promise<ResponseObject> {
    const address = await this.prisma.address.findUnique({ where: { id } })
    return { success: true, data: address }
  }
}
