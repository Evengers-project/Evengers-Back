import { Test, TestingModule } from '@nestjs/testing';
import { GeoLocController } from './geoLoc.controller';
import { GeoLocService } from './geoLoc.service';

describe('GeoLocController', () => {
  let controller: GeoLocController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GeoLocController],
      providers: [GeoLocService],
    }).compile();

    controller = module.get<GeoLocController>(GeoLocController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
