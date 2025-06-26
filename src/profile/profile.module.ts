import { Module } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { ProfileController } from './profile.controller';
import { UserhasabilityModule } from 'src/userhasability/userhasability.module';
import { UserhasassociationModule } from 'src/userhasassociation/userhasassociation.module';

@Module({
  imports: [UserhasabilityModule, UserhasassociationModule],
  providers: [ProfileService],
  controllers: [ProfileController]
})
export class ProfileModule {}
