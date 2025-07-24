import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common"
import { GeoLocService } from "./geoLoc.service"
import { Public } from "src/utils/decorators/auth/public.decorator"
import { NatsService } from "src/nats/nats.service"
import { CreateGeoLocDto } from "./dto/CreateGeoLocDto"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { UpdateGeoLocDto } from "./dto/UpdateGeoLocDto"
import { MsGeoLocInterface } from "./interfaces/MsGeoLocInterface"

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

  @Public()
  //@RoleLevel(20)
  @Get("all")
  async findAll(): Promise<MsGeoLocInterface[]> {
    return await this.natsService.send("search-location", {})
  }

  @Public()
  //@RoleLevel(20)
  @Post()
  async create(@Body() body: CreateGeoLocDto): Promise<void> {
    this.natsService.emit("create-location", body)
  }

  @Public()
  @Patch()
  async update(@Param("id") addressId: string, @Body() body: UpdateGeoLocDto): Promise<void> {
    this.natsService.emit("update-location", { addressId, body })
  }

  @Public()
  @Delete()
  async delete(@Param("id") id: string): Promise<void> {
    this.natsService.emit("delete-location", { id })
  }

  @Get("/search/near")
  async searchByPointAndRadius(@Body() data: { coordinates: [number, number]; radius: number; objectType: string }): Promise<MsGeoLocInterface[]> {
    return this.natsService.send("search-location-by-coordinates-and-radius", data)
  }
}
