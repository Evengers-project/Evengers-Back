import { Module } from '@nestjs/common';
import { UserhaseventService } from './userhasevent.service';

@Module({
  providers: [UserhaseventService]
})
export class UserhaseventModule {}
