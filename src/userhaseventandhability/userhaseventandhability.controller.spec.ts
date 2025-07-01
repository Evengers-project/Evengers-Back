import { Test, TestingModule } from '@nestjs/testing';
import { UserhaseventandhabilityController } from './userhaseventandhability.controller';
import { UserhaseventandhabilityService } from './userhaseventandhability.service';

describe('UserhaseventandhabilityController', () => {
  let controller: UserhaseventandhabilityController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserhaseventandhabilityController],
      providers: [UserhaseventandhabilityService],
    }).compile();

    controller = module.get<UserhaseventandhabilityController>(UserhaseventandhabilityController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
