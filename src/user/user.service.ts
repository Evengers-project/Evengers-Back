import { Injectable } from "@nestjs/common"
import { PrismaService } from "../../prisma/prisma.service"
import { CreateUserDto } from "./dto/CreateUserDto"
import { User } from "@prisma/client"

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}


  async create(data: CreateUserDto): Promise<{ success: boolean, message: string } > {

    try {
      await this.prisma.user.create({
        data: {
          email: data.email,
          password: data.password, // Faille de sécu
          role: {
            connect: { id: 1 },
          },
        },
      })
      return { success: true, message: "User created successfully" }
    } catch (error) {
      return { success: false, message: error.message}
    }
        //prismaMock.user.create()

  }

  async getByEmail(email: string): Promise<User | null> {
    //this.prisma.user.findUnique({ where: { email }, omit: { password: false } })
    return this.prisma.user.findUnique({ where: { email } })
  }
}


