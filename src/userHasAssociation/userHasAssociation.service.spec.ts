import { Test, TestingModule } from "@nestjs/testing"
import { UserHasAssociationService } from "./userHasAssociation.service"

describe("UserhasassociationService", () => {
  let service: UserHasAssociationService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserHasAssociationService],
    }).compile()

    service = module.get<UserHasAssociationService>(UserHasAssociationService)
  })

  it("should be defined", () => {
    expect(service).toBeDefined()
  })
})
