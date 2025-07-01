import { BadRequestException, Body, ConflictException, Controller, Get, Post } from "@nestjs/common"
import { EventService } from "./event.service"
import { CreateEventDto } from "./dto.ts/CreateEventDto"
import { EventHasAbilityDto } from "src/eventhasability/dto/EventHasAbilityDto"
import { UserHasEventAndAbilityDto } from "src/userhaseventandhability/dto/UserHasEventAndAbilityDto"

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
  async create(@Body() body: CreateEventDto): Promise<void> {
    //Vérif qu'un évènement avec le meme nom n'existe pas déjà
    const foundEvent = await this.eventService.findByName(body.name)
    if (foundEvent.success) throw new ConflictException(`Event ${body.name} already exist`)

    //Ajout de l'évènement
    const eventCreate = await this.eventService.create(body)
    if (!eventCreate.success) throw new Error()
  }

  @Post(":id/assignment/publish")
  async publishEvent(@Body() abilities: EventHasAbilityDto, @Body() userAssignment: UserHasEventAndAbilityDto) {
    //const abilitiesInEvent = 
  }

  @Post(":id/assignment/save")
   async saveEvent() {
    
  }

}
