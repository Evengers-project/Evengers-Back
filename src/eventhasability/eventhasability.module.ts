import { Module } from '@nestjs/common';
import { EventhasabilityService } from './eventhasability.service';
import { EventhasabilityController } from './eventhasability.controller';

@Module({
  controllers: [EventhasabilityController],
  providers: [EventhasabilityService],
})
export class EventhasabilityModule {}
