import { Test, TestingModule } from '@nestjs/testing';
import { UserhasassociationController } from './userhasassociation.controller';

describe('UserhasassociationController', () => {
  let controller: UserhasassociationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserhasassociationController],
    }).compile();

    controller = module.get<UserhasassociationController>(UserhasassociationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
