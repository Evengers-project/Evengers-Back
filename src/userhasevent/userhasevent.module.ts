import { Module } from '@nestjs/common';
import { UserhaseventService } from './userhasevent.service';

@Module({
  exports: [UserhaseventService],
  providers: [UserhaseventService]
})
export class UserhaseventModule {}
