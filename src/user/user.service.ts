import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { CreateUserDto } from "./dto/CreateUserDto"
import { User } from "@prisma/client"

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateUserDto): Promise<{ message: string }> {
    await this.prisma.user.create({
      data: {
        email: data.email,
        password: data.password,
        role: {
          connect: { id: 1 },
        },
      },
    })
    return { message: "User created successfully" }
  }

  async getByEmail(email: string): Promise<User | null> {
    //this.prisma.user.findUnique({ where: { email }, omit: { password: false } })
    return this.prisma.user.findUnique({ where: { email } })
  }
}
