import { Test, TestingModule } from "@nestjs/testing"
import { UserhaseventandhabilityController } from "./userhaseventandability.controller"
import { UserhaseventandhabilityService } from "./userhaseventandability.service"

describe("UserhaseventandhabilityController", () => {
  let controller: UserhaseventandhabilityController

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserhaseventandhabilityController],
      providers: [UserhaseventandhabilityService],
    }).compile()

    controller = module.get<UserhaseventandhabilityController>(UserhaseventandhabilityController)
  })

  it("should be defined", () => {
    expect(controller).toBeDefined()
  })
})
