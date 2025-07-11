import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class NatsService {
  constructor(
    @Inject('NATS')
    private readonly nats: ClientProxy,
  ) {}

  async send(subject: string, data: Record<string, any>): Promise<any> {
    return firstValueFrom(this.nats.send(subject, data));
  }

  emit(subject: string, data: Record<string, any>): void {
    this.nats.emit(subject, data);
  }
}
