import { Injectable } from "@nestjs/common"
import { PrismaService } from "../../prisma/prisma.service"
import { UserDto } from "./dto/UserDto"
import * as bcrypt from "bcrypt"
import { ResponseObject } from "./types"
import { EventService } from "src/event/event.service"

@Injectable()
export class UserService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(data: UserDto): Promise<ResponseObject> {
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

  async findById(id: number): Promise<ResponseObject> {
    try {
      const user = await this.prisma.user.findUniqueOrThrow({ where: { id } })
      return { success: true, data: user }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async findByEmail(email: string): Promise<ResponseObject> {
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
