import { Test, TestingModule } from "@nestjs/testing"
import { UserhasNotificationService } from "./userhasnotification.service"

describe("UserhasnotificationService", () => {
  let service: UserhasNotificationService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserhasNotificationService],
    }).compile()

    service = module.get<UserhasNotificationService>(UserhasNotificationService)
  })

  it("should be defined", () => {
    expect(service).toBeDefined()
  })
})
