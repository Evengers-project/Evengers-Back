import { Test, TestingModule } from "@nestjs/testing"
import { UserHasNotificationController } from "./userHasNotification.controller"

describe("UserhasnotificationController", () => {
  let controller: UserHasNotificationController

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserHasNotificationController],
    }).compile()

    controller = module.get<UserHasNotificationController>(UserHasNotificationController)
  })

  it("should be defined", () => {
    expect(controller).toBeDefined()
  })
})
