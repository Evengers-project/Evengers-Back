import { Injectable } from "@nestjs/common"
import { PrismaService } from "../../prisma/prisma.service"
import { UserDto } from "./dto/UserDto"
import * as bcrypt from "bcrypt"
import { Role, User } from "@prisma/client"

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: number): Promise<User> {
    return this.prisma.user.findUniqueOrThrow({ where: { id } })
  }

  // cas spécifique ou on ne peux pas de throw pour l'authentification
  async findByEmail(email: string): Promise<(User & { role: Role }) | null> {
    return this.prisma.user.findUnique({
      where: { email },
      include: {
        role: true,
      },
    })
  }

  // FIND ALL

  async create(data: UserDto): Promise<void> {
    await this.prisma.user.create({
      data: {
        email: data.email,
        password: await bcrypt.hash(data.password, 10),
        role: {
          connect: { id: 1 },
        },
      },
    })
  }

  // UPDATE
  async update(data: Partial<UserDto>, id: number): Promise<void> {
    await this.prisma.user.update({ where: { id }, data })
  }
  // DELETE
}
