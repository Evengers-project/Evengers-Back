import { Injectable } from "@nestjs/common"
import { CreateAddressDto } from "./dto/create-address.dto"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"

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
}
