import { Test, TestingModule } from "@nestjs/testing"
import { EventHasAbilityController } from "./eventHasAbility.controller"
import { EventHasAbilityService } from "./eventHasAbility.service"

describe("EventhasabilityController", () => {
  let controller: EventHasAbilityController

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EventHasAbilityController],
      providers: [EventHasAbilityService],
    }).compile()

    controller = module.get<EventHasAbilityController>(EventHasAbilityController)
  })

  it("should be defined", () => {
    expect(controller).toBeDefined()
  })
})
