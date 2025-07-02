import { Module } from '@nestjs/common';
import { UserhaseventandhabilityService } from './userhaseventandhability.service';
import { UserhaseventandhabilityController } from './userhaseventandhability.controller';

@Module({
  exports: [UserhaseventandhabilityService],
  controllers: [UserhaseventandhabilityController],
  providers: [UserhaseventandhabilityService],
})
export class UserhaseventandhabilityModule {}
