import { Test, TestingModule } from "@nestjs/testing"
import { UserHasEventAndAbilityController } from "./userHasEventAndAbility.controller"
import { UserHasEventAndAbilityService } from "./userHasEventAndAbility.service"

describe("UserhaseventandhabilityController", () => {
  let controller: UserHasEventAndAbilityController

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserHasEventAndAbilityController],
      providers: [UserHasEventAndAbilityService],
    }).compile()

    controller = module.get<UserHasEventAndAbilityController>(UserHasEventAndAbilityController)
  })

  it("should be defined", () => {
    expect(controller).toBeDefined()
  })
})
