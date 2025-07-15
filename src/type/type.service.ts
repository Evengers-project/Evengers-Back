import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { CreateOrUpdateTypeDto } from "./dto/CreateOrUpdateTypeDto"
import { Type } from "@prisma/client"

@Injectable()
export class TypeService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: number): Promise<Type> {
    return this.prisma.type.findUniqueOrThrow({ where: { id } })
  }

  async findAll(): Promise<Type[]> {
    return this.prisma.type.findMany()
  }

  async create(data: CreateOrUpdateTypeDto): Promise<void> {
    await this.prisma.type.create({ data })
  }

  async update(id: number, data: CreateOrUpdateTypeDto): Promise<void> {
    await this.prisma.type.update({ where: { id }, data })
  }

  // DELETE
}
