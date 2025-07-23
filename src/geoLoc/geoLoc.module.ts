import { Module } from '@nestjs/common';
import { GeoLocService } from './geoLoc.service';
import { GeoLocController } from './geoLoc.controller';

@Module({
  controllers: [GeoLocController],
  providers: [GeoLocService],
})
export class GeoLocModule {}
