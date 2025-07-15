import { Test, TestingModule } from "@nestjs/testing"
import { EventHasAbilityService } from "./eventHasAbility.service"

describe("EventhasabilityService", () => {
  let service: EventHasAbilityService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EventHasAbilityService],
    }).compile()

    service = module.get<EventHasAbilityService>(EventHasAbilityService)
  })

  it("should be defined", () => {
    expect(service).toBeDefined()
  })
})
