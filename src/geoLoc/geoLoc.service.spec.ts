import { Test, TestingModule } from '@nestjs/testing';
import { GeoLocService } from './geoLoc.service';

describe('GeoLocService', () => {
  let service: GeoLocService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GeoLocService],
    }).compile();

    service = module.get<GeoLocService>(GeoLocService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
