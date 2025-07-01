import { Test, TestingModule } from '@nestjs/testing';
import { UserhaseventService } from './userhasevent.service';

describe('UserhaseventService', () => {
  let service: UserhaseventService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserhaseventService],
    }).compile();

    service = module.get<UserhaseventService>(UserhaseventService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
