import { Module } from '@nestjs/common';
import { NotifSSEService } from './notifSSE.service';
import { NotifSSEController } from './notifSSE.controller';

@Module({
  providers: [NotifSSEService],
  exports: [NotifSSEService],
  controllers: [NotifSSEController],
})
export class NotifSSEModule {}
