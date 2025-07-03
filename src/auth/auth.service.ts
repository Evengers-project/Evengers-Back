import { Injectable } from "@nestjs/common"
import { TokenType } from "@prisma/client"
import { PrismaService } from "../../prisma/prisma.service"
import { ResponseObject } from "src/user/types"
import { ResetPasswordDto } from "./dto/resetPasswordDto"
import * as bcrypt from "bcrypt"
@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async createOrUpdateToken(
    type_userId: { userId: number; type: TokenType },
    data: {
      token: string
      userId: number
      type: TokenType
    },
  ): Promise<ResponseObject> {
    try {
      const { userId, token, ...new_data } = data
      const hashedToken = await bcrypt.hash(token, 10)
      await this.prisma.token.upsert({
        where: {
          type_userId,
        },
        create: {
          user: { connect: { id: userId } },
          token: hashedToken,
          ...new_data,
        },
        update: {
          token: hashedToken,
        },
      })
      return { success: true, message: "Token ajoutée/modifiée" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async getByUserId(userId: number): Promise<ResponseObject> {
    try {
      const token = await this.prisma.token.findFirstOrThrow({ where: { userId } })
      return { success: true, data: token }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async modifyPassword(id: number, password: ResetPasswordDto): Promise<ResponseObject> {
    const { new_password } = password
    try {
      await this.prisma.user.update({ where: { id }, data: { password: await bcrypt.hash(new_password, 10) } })
      return { success: true, message: "Le mot de passe de l'utilisateur à été modifié" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async getTokenAndUser(token: string): Promise<ResponseObject> {
    try {
      const tokenAndUser = await this.prisma.token.findFirstOrThrow({
        where: { token },
        include: {
          user: true,
        },
      })
      return { success: true, data: tokenAndUser }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
