import { Module } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { ProfileController } from './profile.controller';
import { UserhasabilityModule } from 'src/userhasability/userhasability.module';
import { UserhasassociationModule } from 'src/userhasassociation/userhasassociation.module';
import { EventModule } from 'src/event/event.module';

@Module({
  imports: [UserhasabilityModule, UserhasassociationModule, EventModule],
  providers: [ProfileService],
  controllers: [ProfileController]
})
export class ProfileModule {}
