import { Injectable } from "@nestjs/common"
import { CreateAddressDtoPayload } from "./dto/create-address.dto"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"

@Injectable()
export class AddressService {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: CreateAddressDtoPayload): Promise<ResponseObject> {
    try {
      const { userId, ...new_data } = data
      await this.prisma.address.create({
        data: {
          ...new_data,
          profiles: { connect: { userId: userId } },
        },
      })
      return { success: true, message: "adresse crée pour le profil de l'utilisateur" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
