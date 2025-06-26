import { Module } from '@nestjs/common';
import { UserhasassociationService } from './userhasassociation.service';
import { UserhasassociationController } from './userhasassociation.controller';

@Module({
  exports: [UserhasassociationService],
  providers: [UserhasassociationService],
  controllers: [UserhasassociationController]
})
export class UserhasassociationModule {}
