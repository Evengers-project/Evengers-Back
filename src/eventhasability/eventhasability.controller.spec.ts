import { Test, TestingModule } from '@nestjs/testing';
import { EventhasabilityController } from './eventhasability.controller';
import { EventhasabilityService } from './eventhasability.service';

describe('EventhasabilityController', () => {
  let controller: EventhasabilityController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EventhasabilityController],
      providers: [EventhasabilityService],
    }).compile();

    controller = module.get<EventhasabilityController>(EventhasabilityController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
