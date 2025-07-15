import { Test, TestingModule } from "@nestjs/testing"
import { UserHasEventAndAbilityService } from "./userHasEventAndAbility.service"

describe("UserhaseventandhabilityService", () => {
  let service: UserHasEventAndAbilityService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserHasEventAndAbilityService],
    }).compile()

    service = module.get<UserHasEventAndAbilityService>(UserHasEventAndAbilityService)
  })

  it("should be defined", () => {
    expect(service).toBeDefined()
  })
})
