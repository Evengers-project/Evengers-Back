import { Injectable } from "@nestjs/common"
import { User } from "@prisma/client"
import { PrismaService } from "prisma/prisma.service"
import { LoginDto } from "src/auth/dto/login.dto"

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUniqueOrThrow({ where: { email } })
  }

  findById(id: number): Promise<User> {
    return this.prisma.user.findUniqueOrThrow({ where: { id } })
  }
  create(data: LoginDto): Promise<User> {
    const { roleId, ...new_data } = data
    return this.prisma.user.create({ data: { role: { connect: { id: roleId } }, ...new_data } })
  }
}
