import { Body, Controller, Get, Post, Query } from "@nestjs/common"
import { GeoLocService } from "./geoLoc.service"
import { Public } from "src/utils/decorators/auth/public.decorator"
import { NatsService } from "src/nats/nats.service"
import { CreateGeoLocDto } from "./dto/CreateGeoLocDto"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"

@Controller("geo")
export class GeoLocController {
  constructor(
    private readonly geoService: GeoLocService,
    private readonly natsService: NatsService,
  ) {}

  @Public()
  //@RoleLevel(20)
  @Get("search")
  async search(@Query("q") q: string) {
    return await this.geoService.search(q)
  }

  @RoleLevel(20)
  @Get("all")
  async findAll(): Promise<
    { location: { type: string; coordinates: [number, number]; _id: number; objectType: string; objectId: number; __v: number } }[]
  > {
    return await this.natsService.send("search-location", {})
  }

  @RoleLevel(20)
  @Post("create")
  async create(@Body() body: CreateGeoLocDto): Promise<void> {
    return await this.natsService.send("create-location", body)
  }
}
