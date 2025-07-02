import { Module } from '@nestjs/common';
import { EventhasabilityService } from './eventhasability.service';
import { EventhasabilityController } from './eventhasability.controller';

@Module({
  exports: [EventhasabilityService],
  controllers: [EventhasabilityController],
  providers: [EventhasabilityService],
})
export class EventhasabilityModule {}
