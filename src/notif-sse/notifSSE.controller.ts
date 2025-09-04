import { Controller, Sse, MessageEvent, Get, Post, Body } from '@nestjs/common';
import { NotifSSEService } from './notifSSE.service';
import { Public } from 'src/utils/decorators/auth/public.decorator';
import { Observable } from 'rxjs';

@Controller('notifications')
export class NotifSSEController {
  constructor(private readonly notifService: NotifSSEService) {}

  @Public()
  @Get('stream')
  @Sse()
  stream(): Observable<MessageEvent> {
    return this.notifService.getStream();
  }

  @Public()
  @Post('notify')
  notify(@Body() body: { message: string }) {
    this.notifService.broadcast(body.message);
    return { status: 'ok' };
  }
}
