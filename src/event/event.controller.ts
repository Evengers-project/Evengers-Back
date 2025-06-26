import { BadRequestException, Controller, Get } from "@nestjs/common"
import { EventService } from "./event.service"

@Controller("event")
export class EventController {
  constructor(private readonly eventService: EventService) {}

  @Get()
  async findAll(): Promise<Event[]> {
    const events = await this.eventService.findAll()
    if (!events.success) throw new BadRequestException()
    return events.data
  }
}
