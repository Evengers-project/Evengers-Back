import { Test, TestingModule } from "@nestjs/testing"
import { UserHasAssociationController } from "./userHasAssociation.controller"

describe("UserHasAssociationController", () => {
  let controller: UserHasAssociationController

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserHasAssociationController],
    }).compile()

    controller = module.get<UserHasAssociationController>(UserHasAssociationController)
  })

  it("should be defined", () => {
    expect(controller).toBeDefined()
  })
})
