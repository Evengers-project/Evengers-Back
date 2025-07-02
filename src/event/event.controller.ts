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
  Req,
} from "@nestjs/common"
import { EventService } from "./event.service"
import { EventhasabilityService } from "src/eventhasability/eventhasability.service"
import { UserHasEventAndAbilityService } from "src/userhaseventandability/userhaseventandability.service"
import { UserHasEventService } from "src/userhasevent/userhasevent.service"
import { CreateUserHasEventAndAbilityDto } from "src/userhaseventandability/dto/CreateUserHasEventAndAbilityDto"
import { CreateEventDto } from "./dto.ts/CreateEventDto"
import { RequestWithPayload } from "src/auth/types"

@Controller("event")
export class EventController {
  constructor(
    private readonly eventService: EventService,
    private readonly eventHasAbilityService: EventhasabilityService,
    private readonly userHasEventAndAbilityService: UserHasEventAndAbilityService,
    private readonly userHasEventService: UserHasEventService,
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
  async create(@Body() body: CreateEventDto, @Req() req: RequestWithPayload): Promise<void> {
    //Ajout de l'évènement
    const eventCreate = await this.eventService.create(body)
    if (!eventCreate.success) throw new Error()
    //Ajout de l'organisateur en base
    const addOrganizer = await this.userHasEventService.create({ eventId: eventCreate.data.id, userId: req.user.sub })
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
    console.log("🚀 ~ EventController ~ saveEvent ~ addUserInAbilities:", addUserInAbilities)
    if (!addUserInAbilities.success) throw new BadRequestException(addUserInAbilities.message)
  }
}
