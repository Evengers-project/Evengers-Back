import { Test, TestingModule } from '@nestjs/testing';
import { EventhasabilityService } from './eventhasability.service';

describe('EventhasabilityService', () => {
  let service: EventhasabilityService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EventhasabilityService],
    }).compile();

    service = module.get<EventhasabilityService>(EventhasabilityService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
