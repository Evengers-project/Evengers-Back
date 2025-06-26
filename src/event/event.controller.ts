import { BadRequestException, Body, ConflictException, Controller, Get, Post } from "@nestjs/common"
import { EventService } from "./event.service"
import { CreateEventDto } from "./dto.ts/CreateEventDto"
import { TypeService } from "src/type/type.service"

@Controller("event")
export class EventController {
  constructor(private readonly eventService: EventService) {}

  //GET
  @Get()
  async findAll(): Promise<Event[]> {
    //Va chercher tous les events
    const events = await this.eventService.findAll()
    if (!events.success) throw new BadRequestException()
    return events.data
  }

  //POST
  @Post("create")
  async create(@Body() body: CreateEventDto) {
    //Vérif qu'un évènement avec le meme nom n'existe pas déjà
    const foundEvent = await this.eventService.findByName(body.name)
    if (foundEvent.success) throw new ConflictException(`Event ${body.name} already exist`)

    //Ajout de l'évènement
    const eventCreate = await this.eventService.create(body)
    if (!eventCreate.success) throw new Error()
  }
}
