import { Test, TestingModule } from "@nestjs/testing"
import { UserHasAbilityService } from "./userHasAbility.service"

describe("UserhasabilityService", () => {
  let service: UserHasAbilityService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserHasAbilityService],
    }).compile()

    service = module.get<UserHasAbilityService>(UserHasAbilityService)
  })

  it("should be defined", () => {
    expect(service).toBeDefined()
  })
})
