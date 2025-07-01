import { Test, TestingModule } from '@nestjs/testing';
import { UserhasnotificationController } from './userhasnotification.controller';

describe('UserhasnotificationController', () => {
  let controller: UserhasnotificationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserhasnotificationController],
    }).compile();

    controller = module.get<UserhasnotificationController>(UserhasnotificationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
