import { Injectable } from "@nestjs/common"
import { PrismaService } from "../../prisma/prisma.service"
import { CreateUserDto } from "./dto/CreateUserDto"
import { User } from "@prisma/client"
import * as bcrypt from "bcrypt"
import { ResponseObject } from "./types"

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateUserDto): Promise<ResponseObject> {
    try {
      await this.prisma.user.create({
        data: {
          email: data.email,
          password: await bcrypt.hash(data.password, 10),
          role: {
            connect: { id: 1 },
          },
        },
      })
      return { success: true, message: "User created successfully" }
    } catch (error) {
      return { success: false, message: error.message }
    }
    //prismaMock.user.create()
  }

  async getById(id: number): Promise<ResponseObject> {
    try {
      const user = await this.prisma.user.findUniqueOrThrow({ where: { id } })
      return { success: true, data: user }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async getByEmail(email: string): Promise<ResponseObject> {
    try {
      const user = await this.prisma.user.findUniqueOrThrow({
        where: { email },
        include: {
          role: true,
        },
      })
      return { success: true, data: user }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
