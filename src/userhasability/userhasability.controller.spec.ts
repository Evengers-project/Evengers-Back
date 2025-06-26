import { Test, TestingModule } from '@nestjs/testing';
import { UserhasabilityController } from './userhasability.controller';

describe('UserhasabilityController', () => {
  let controller: UserhasabilityController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserhasabilityController],
    }).compile();

    controller = module.get<UserhasabilityController>(UserhasabilityController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
