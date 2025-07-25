import { Module } from '@nestjs/common';
import { GeoLocService } from './geoLoc.service';
import { GeoLocController } from './geoLoc.controller';
import { NatsModule } from 'src/nats/nats.module';

@Module({
  imports: [NatsModule],
  controllers: [GeoLocController],
  providers: [GeoLocService],
})
export class GeoLocModule {}
