import { Module } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { ProfileController } from './profile.controller';
import { UserhasabilityModule } from 'src/userhasability/userhasability.module';

@Module({
  imports: [UserhasabilityModule],
  providers: [ProfileService],
  controllers: [ProfileController]
})
export class ProfileModule {}
