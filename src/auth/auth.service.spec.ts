import { Test, TestingModule } from "@nestjs/testing"
import { AuthService } from "./auth.service"
import { PrismaService } from "../../prisma/prisma.service"
import { TokenType } from "@prisma/client"

const prismaMock = {
  token: {
    upsert: jest.fn(),
    findFirstOrThrow: jest.fn(),
  },
}

describe("AuthService", () => {
  let service: AuthService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
      ],
    }).compile()

    service = module.get<AuthService>(AuthService)
    prismaMock.token.findFirstOrThrow.mockClear()
    prismaMock.token.upsert.mockClear()
  })

  it("should be defined", () => {
    expect(service).toBeDefined()
  })

  describe("when the create method is called", () => {
    describe("when the create method return message", () => {
      it("should return message on success", async () => {
        interface TokenInterface {
          token: string
          userId: number
          type: TokenType
        }
        const TokenDto: TokenInterface = {
          token: "123456",
          userId: 1,
          type: "ACCESS",
        }
        prismaMock.token.upsert.mockResolvedValue({
          token: TokenDto.token,
          userId: TokenDto.userId,
          type: TokenDto.type,
        })

        const resultat = await service.createOrUpdateToken({ userId: 1, type: "ACCESS" }, TokenDto)
        console.log("🚀 ~ it ~ resultat:", resultat)
        expect(resultat).toMatchObject({ success: true, message: "Token ajoutée/modifiée" })
      })

      it("should return message on error when token not found", async () => {
        const errorValue = "token not found"
        prismaMock.token.findFirstOrThrow.mockRejectedValue(new Error(errorValue))

        interface TokenInterface {
          token: string
          userId: number
          type: TokenType
        }
        const TokenDto: TokenInterface = {
          token: "123456",
          userId: 1,
          type: "ACCESS",
        }
        const resultat = await service.getByUserId(TokenDto.userId)
        expect(resultat).toMatchObject({ message: errorValue, success: false })
      })
    })
  })
})
