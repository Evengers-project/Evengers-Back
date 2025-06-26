import { Module } from '@nestjs/common';
import { UserhasabilityService } from './userhasability.service';
import { UserhasabilityController } from './userhasability.controller';

@Module({
  exports: [UserhasabilityService],
  providers: [UserhasabilityService],
  controllers: [UserhasabilityController]
})
export class UserhasabilityModule {}
