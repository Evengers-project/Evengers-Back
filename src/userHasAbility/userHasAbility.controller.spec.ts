import { Test, TestingModule } from "@nestjs/testing"
import { UserHasAbilityController } from "./userHasAbility.controller"

describe("UserhasabilityController", () => {
  let controller: UserHasAbilityController

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserHasAbilityController],
    }).compile()

    controller = module.get<UserHasAbilityController>(UserHasAbilityController)
  })

  it("should be defined", () => {
    expect(controller).toBeDefined()
  })
})
