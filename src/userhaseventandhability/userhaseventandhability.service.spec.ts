import { Test, TestingModule } from '@nestjs/testing';
import { UserhaseventandhabilityService } from './userhaseventandhability.service';

describe('UserhaseventandhabilityService', () => {
  let service: UserhaseventandhabilityService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserhaseventandhabilityService],
    }).compile();

    service = module.get<UserhaseventandhabilityService>(UserhaseventandhabilityService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
