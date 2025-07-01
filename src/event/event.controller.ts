import { BadRequestException, Body, ConflictException, Controller, Get, HttpException, HttpStatus, Param, ParseIntPipe, Post } from "@nestjs/common"
import { EventService } from "./event.service"
import { CreateEventDto } from "./dto.ts/CreateEventDto"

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

  @Get(":id")
  async findById(@Param("id", ParseIntPipe) id: number): Promise<Event> {
    const notifs = await this.eventService.findById(id)
    if (!notifs.success) throw new HttpException(`No notif with id ${id}`, HttpStatus.NOT_FOUND)
    return notifs.data
  }

  //POST
  @Post("create")
  async create(@Body() body: CreateEventDto): Promise<void> {
    //Vérif qu'un évènement avec le meme nom n'existe pas déjà
    const foundEvent = await this.eventService.findByName(body.name)
    if (foundEvent.success) throw new ConflictException(`Event ${body.name} already exist`)

    //Ajout de l'évènement
    const eventCreate = await this.eventService.create(body)
    if (!eventCreate.success) throw new Error()
  }
}
