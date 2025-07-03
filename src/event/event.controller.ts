import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
} from "@nestjs/common"
import { EventService } from "./event.service"
import { EventhasabilityService } from "src/eventhasability/eventhasability.service"
import { UserHasEventAndAbilityService } from "src/userhaseventandability/userhaseventandability.service"
import { UserHasEventService } from "src/userhasevent/userhasevent.service"
import { CreateUserHasEventAndAbilityDto } from "src/userhaseventandability/dto/CreateUserHasEventAndAbilityDto"
import { CreateEventDto } from "./dto.ts/CreateEventDto"
import { RequestWithPayload } from "src/auth/types"
import { UpdateEventDto } from "./dto.ts/UpdateEventDto"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { CheckOwnership } from "src/utils/decorators/role/check-ownership.decorator"
import { filter } from "rxjs"
import { FilterEventDto } from "./dto.ts/FilterEventDto"

@Controller("event")
export class EventController {
  constructor(
    private readonly eventService: EventService,
    private readonly eventHasAbilityService: EventhasabilityService,
    private readonly userHasEventAndAbilityService: UserHasEventAndAbilityService,
    private readonly userHasEventService: UserHasEventService,
  ) {}

  @RoleLevel(20)
  @Get()
  async findAll(@Query() filter?: FilterEventDto): Promise<Event[]> {
    //Va chercher tous les events avec les filtres optionnels
    const events = await this.eventService.findAll(filter)
    if (!events.success) throw new BadRequestException()
    return events.data
  }

  @RoleLevel(20)
  @Get(":id")
  async findById(@Param("id", ParseIntPipe) id: number): Promise<Event> {
    const event = await this.eventService.findById(id)
    if (!event.success) throw new HttpException(`No event with id ${id}`, HttpStatus.NOT_FOUND)
    return event.data
  }

  @RoleLevel(70)
  @Post("create")
  async create(@Body() body: CreateEventDto, @Req() req: RequestWithPayload): Promise<void> {
    //Ajout de l'évènement
    const eventCreate = await this.eventService.create(body)
    if (!eventCreate.success) throw new Error()
    //Ajout de l'organisateur en base
    const addOrganizer = await this.userHasEventService.create({ eventId: eventCreate.data.id, userId: req.user.sub })
    if (!addOrganizer.success) throw new Error()
  }

  @RoleLevel(70)
  @Post(":id/assignment/publish")
  async publishEvent(@Param("id", ParseIntPipe) eventId: number, @Body() userAssignment: CreateUserHasEventAndAbilityDto): Promise<void> {
    const addAbilities = await this.eventHasAbilityService.create({
      eventId: eventId,
      abilityId: userAssignment.abilityId,
    })
    if (!addAbilities.success) throw new BadRequestException("Une erreur est survenue")

    const addUserInAbilities = await this.userHasEventAndAbilityService.create(userAssignment)
    if (!addUserInAbilities.success) throw new BadRequestException(addUserInAbilities.message)
    await this.eventService.updatePublished(eventId)
  }

  @RoleLevel(70)
  @Post(":id/assignment/save")
  async saveEvent(@Param("id", ParseIntPipe) eventId: number, @Body() userAssignment: CreateUserHasEventAndAbilityDto): Promise<void> {
    const addAbilities = await this.eventHasAbilityService.create({
      eventId: eventId,
      abilityId: userAssignment.abilityId,
    })
    if (!addAbilities.success) throw new BadRequestException("Une erreur est survenue")

    const addUserInAbilities = await this.userHasEventAndAbilityService.create(userAssignment)
    if (!addUserInAbilities.success) throw new BadRequestException(addUserInAbilities.message)
  }

  @RoleLevel(70)
  @CheckOwnership("findById", EventService)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() body: UpdateEventDto): Promise<void> {
    const eventUpdated = await this.eventService.update(id, body)
    if (!eventUpdated.success) throw new BadRequestException()
  }
}
