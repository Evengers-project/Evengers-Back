import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
} from "@nestjs/common"
import { EventService } from "./event.service"
import { EventhasabilityService } from "src/eventhasability/eventhasability.service"
import { UserhaseventandhabilityService } from "src/userhaseventandhability/userhaseventandhability.service"
import { UserhaseventService } from "src/userhasevent/userhasevent.service"
import { CreateEventWithOrganizerDto } from "./dto.ts/CreateEventWithOrganizerDto"
import { CreateUserHasEventAndAbilityDto } from "src/userhaseventandhability/dto/CreateUserHasEventAndAbilityDto"

@Controller("event")
export class EventController {
  constructor(
    private readonly eventService: EventService,
    private readonly eventHasAbilityService: EventhasabilityService,
    private readonly userHasEventAndAbilityService: UserhaseventandhabilityService,
    private readonly userHasEventService: UserhaseventService,
  ) {}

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
  async create(@Body() body: CreateEventWithOrganizerDto): Promise<void> {
    //Vérif qu'un évènement avec le meme nom n'existe pas déjà
    const foundEvent = await this.eventService.findByName(body.event.name)
    if (foundEvent.success) throw new ConflictException(`Event ${body.event.name} already exist`)

    //Ajout de l'évènement
    const eventCreate = await this.eventService.create(body.event)
    if (!eventCreate.success) throw new Error()

    //Ajout de l'organisateur en base
    const addOrganizer = await this.userHasEventService.create(body.organizer)
    if (!addOrganizer.success) throw new Error()
  }

  @Post(":id/assignment/publish")
  async publishEvent(@Body() userAssignment: CreateUserHasEventAndAbilityDto): Promise<void> {
    const addAbilities = await this.eventHasAbilityService.create({
      eventId: userAssignment.eventId,
      abilityId: userAssignment.abilityId,
    })
    if (!addAbilities.success) throw new BadRequestException("Une erreur est survenue")

    const addUserInAbilities = await this.userHasEventAndAbilityService.create(userAssignment)
    if (!addUserInAbilities.success) throw new BadRequestException(addUserInAbilities.message)
    await this.eventService.updatePublished(userAssignment.eventId)
  }

  @Post(":id/assignment/save")
  async saveEvent(@Body() userAssignment: CreateUserHasEventAndAbilityDto): Promise<void> {
    const addAbilities = await this.eventHasAbilityService.create({
      eventId: userAssignment.eventId,
      abilityId: userAssignment.abilityId,
    })
    if (!addAbilities.success) throw new BadRequestException("Une erreur est survenue")

    const addUserInAbilities = await this.userHasEventAndAbilityService.create(userAssignment)
    if (!addUserInAbilities.success) throw new BadRequestException(addUserInAbilities.message)
  }
}
