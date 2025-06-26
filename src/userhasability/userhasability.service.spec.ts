import { Test, TestingModule } from '@nestjs/testing';
import { UserhasabilityService } from './userhasability.service';

describe('UserhasabilityService', () => {
  let service: UserhasabilityService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserhasabilityService],
    }).compile();

    service = module.get<UserhasabilityService>(UserhasabilityService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
