import { Injectable } from "@nestjs/common"
import { User } from "@prisma/client"
import { PrismaService } from "prisma/prisma.service"
import { CreateUserDto } from "../dtos/user.create.dto"

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  // Create
  async create(data: CreateUserDto): Promise<User> {
    const newUser: User = await this.prisma.user.create({
      data: {
        email: data.email,
        password: data.password,
        status: "PENDING",
        roleId: 1, // par défaut 1 visiteur
      },
    })
    return newUser
  }

  // Read by Email
  async findByEmail(email: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({ where: { email } })
    return user
  }
}
