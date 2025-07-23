import { Controller, Get, Query } from "@nestjs/common"
import { GeoLocService } from "./geoLoc.service"
import { Public } from "src/utils/decorators/auth/public.decorator"

@Controller("geo")
export class GeoLocController {
  constructor(private readonly geoService: GeoLocService) {}

  @Public()
  @Get("search")
  async search(@Query("q") q: string) {
    return await this.geoService.search(q)
  }
}
