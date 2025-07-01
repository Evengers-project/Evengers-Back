import { Module } from '@nestjs/common';
import { UserhaseventandhabilityService } from './userhaseventandhability.service';
import { UserhaseventandhabilityController } from './userhaseventandhability.controller';

@Module({
  controllers: [UserhaseventandhabilityController],
  providers: [UserhaseventandhabilityService],
})
export class UserhaseventandhabilityModule {}
