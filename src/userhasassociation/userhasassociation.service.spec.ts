import { Test, TestingModule } from '@nestjs/testing';
import { UserhasassociationService } from './userhasassociation.service';

describe('UserhasassociationService', () => {
  let service: UserhasassociationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserhasassociationService],
    }).compile();

    service = module.get<UserhasassociationService>(UserhasassociationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
