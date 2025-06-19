import { Injectable } from "@nestjs/common"
import { Prisma, User } from "@prisma/client"
import { PrismaService } from "prisma/prisma.service"
import { userCreateDTO } from "./user.dto"

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}
  //GET
  async getUserByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { email } })
  }

  //POST
  async create(data: userCreateDTO, role: Prisma.RoleWhereUniqueInput): Promise<User> {
    return this.prisma.user.create({ data: { ...data, role: { connect: role } } })
  }
}
