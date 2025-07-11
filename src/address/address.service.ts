import { Injectable } from "@nestjs/common"
import { CreateAddressDto } from "./dto/CreateAddressDto"
import { PrismaService } from "prisma/prisma.service"
import { UpdateAddressDto } from "./dto/UpdateAddressDto"
import { Address } from "@prisma/client"

@Injectable()
export class AddressService {
  constructor(private readonly prisma: PrismaService) {}

  async find(id: number): Promise<Address> {
    return this.prisma.address.findUniqueOrThrow({ where: { id } })
  }

  async create(data: CreateAddressDto): Promise<Address> {
    return this.prisma.address.create({ data })
  }

  async update(id: number, data: UpdateAddressDto): Promise<void> {
    await this.prisma.address.update({ where: { id }, data })
  }

  // DELETE
}
