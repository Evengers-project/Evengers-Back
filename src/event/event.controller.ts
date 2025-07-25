import { Body, Controller, Get, HttpException, HttpStatus, Param, ParseIntPipe, Patch, Post, Query, Req } from "@nestjs/common"
import { EventService } from "./event.service"
import { EventHasAbilityService } from "src/eventHasAbility/eventHasAbility.service"
import { UserHasEventAndAbilityService } from "src/userHasEventAndAbility/userHasEventAndAbility.service"
import { UserHasEventService } from "src/userHasEvent/userHasEvent.service"
import { CreateUserHasEventAndAbilityDto } from "src/userHasEventAndAbility/dto/CreateUserHasEventAndAbilityDto"
import { CreateEventDto } from "./dto.ts/CreateEventDto"
import { RequestWithPayload } from "src/auth/types"
import { UpdateEventDto } from "./dto.ts/UpdateEventDto"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { CheckOwnership } from "src/utils/decorators/role/check-ownership.decorator"
import { FilterEventDto } from "./dto.ts/FilterEventDto"
import { Ability, Event } from "@prisma/client"
import { AddressService } from "src/address/address.service"
import { UserService } from "src/user/user.service"
import { NoCheckOwnership } from "src/utils/decorators/role/no-check-ownership.decorator"

@Controller("event")
export class EventController {
  constructor(
    private readonly eventService: EventService,
    private readonly eventHasAbilityService: EventHasAbilityService,
    private readonly userHasEventAndAbilityService: UserHasEventAndAbilityService,
    private readonly userHasEventService: UserHasEventService,
    private readonly address: AddressService,
  ) {}

  @RoleLevel(20)
  @Get()
  async findAll(@Query() filter?: FilterEventDto): Promise<Event[]> {
    //Va chercher tous les events avec les filtres optionnels
    return this.eventService.findAll(filter)
  }

  @RoleLevel(20)
  @Get("registered")
  async findByRegistered(@Query("user", ParseIntPipe) userId: number): Promise<Event[] | null> {
    return this.eventService.findByRegistered(userId)
  }

  @RoleLevel(70)
  @Get(":id/assignment")
  async findAssignmentById(
    @Param("id", ParseIntPipe) eventId: number,
  ): Promise<{ abilities: Ability[]; assignments: { userId: number; abilityId: number; availabilityId: number }[] }> {
    return await this.eventService.findAssignmentById(eventId)
  }

  @RoleLevel(20)
  @Get(":id")
  async findById(@Param("id", ParseIntPipe) id: number): Promise<Event | null> {
    return this.eventService.findById(id)
  }

  @RoleLevel(70)
  @Post("create")
  async create(@Body() body: CreateEventDto, @Req() req: RequestWithPayload): Promise<Pick<Event, "id">> {
    const { city, country, address, zipCode, organizer, startDate, endDate, ...new_data } = body
    const addressInfo = { city, country, zipCode, location: address }
    //check si addresse existe deja sinon la rajouter et recup l'id
    const response = await this.address.findOne(city, country, zipCode, address)
    let addressId
    if (response) {
      addressId = { id: response.id }
    } else {
      addressId = await this.address.create(addressInfo)
    }
    const newStartDate = new Date(startDate)
    const newEndDate = new Date(endDate)
    const eventComplete = { ...new_data, addressId: addressId.id, startDate: newStartDate, endDate: newEndDate }
    //Ajout de l'évènement avec address id et typeid
    const eventCreate = await this.eventService.create(eventComplete)
    //Ajout de l'organisateur en base
    await this.userHasEventService.create({ eventId: eventCreate.id, userId: organizer })

    return { id: eventCreate.id }
  }

  private async assignUsersInTasks(eventId: number, userAssignment: CreateUserHasEventAndAbilityDto): Promise<void> {
    await this.eventHasAbilityService.create(eventId, { abilityIds: userAssignment.abilityIds })
    const { assignments } = userAssignment

    // Vérifier que chaque userId n'apparait qu'une seule fois pour cet event
    const userIds = assignments.map((a) => a.userId)
    const uniqueUserIds = new Set(userIds)
    if (uniqueUserIds.size !== userIds.length) {
      throw new HttpException("Un utilisateur ne peut pas être assigné plusieurs fois au même événement", HttpStatus.BAD_REQUEST)
    }

    // Vérifier que seul un userId soit affecté à un abilityId
    const abilityIds = assignments.map((a) => a.abilityId)
    const uniqueAbilityIds = new Set(abilityIds)
    if (uniqueAbilityIds.size !== abilityIds.length) {
      throw new HttpException("Une tâche ne peut pas être assignée à plusieurs utilisateurs dans le même événement", HttpStatus.BAD_REQUEST)
    }
    await this.userHasEventAndAbilityService.create(eventId, userAssignment)
  }

  @RoleLevel(70)
  @Post(":id/assignment/publish")
  async publishEvent(@Param("id", ParseIntPipe) eventId: number, @Body() userAssignment: CreateUserHasEventAndAbilityDto): Promise<void> {
    await this.assignUsersInTasks(eventId, userAssignment)
    await this.eventService.updatePublished(eventId)
  }

  @RoleLevel(70)
  @Post(":id/assignment/save")
  async saveEvent(@Param("id", ParseIntPipe) eventId: number, @Body() userAssignment: CreateUserHasEventAndAbilityDto): Promise<void> {
    await this.assignUsersInTasks(eventId, userAssignment)
  }

  @RoleLevel(70)
  @CheckOwnership("findById", UserService)
  @Patch(":id/assignment/publish")
  async updateAndPublishEvent(@Param("id", ParseIntPipe) eventId: number, @Body() userAssignment: CreateUserHasEventAndAbilityDto): Promise<void> {
    await this.eventHasAbilityService.delete(eventId)
    await this.userHasEventAndAbilityService.delete(eventId)
    await this.assignUsersInTasks(eventId, userAssignment)
    await this.eventService.updatePublished(eventId)
  }

  @RoleLevel(70)
  @CheckOwnership("findById", UserService)
  @Patch(":id/assignment/save")
  async updateAndSaveEvent(@Param("id", ParseIntPipe) eventId: number, @Body() userAssignment: CreateUserHasEventAndAbilityDto): Promise<void> {
    await this.eventHasAbilityService.delete(eventId)
    await this.userHasEventAndAbilityService.delete(eventId)
    await this.assignUsersInTasks(eventId, userAssignment)
  }

  @RoleLevel(70)
  //@CheckOwnership("findById", UserService)
  @Patch()
  async update(@Body() body: UpdateEventDto): Promise<void> {
    //check si addresse deja existante si non la creer
    const addressExist = await this.address.findOne(body.form.address, body.form.city, body.form.country, body.form.zipCode.toString())
    if (addressExist) {
      await this.eventService.update(body.id, body.form)
    } else {
      const addressCreate = await this.address.create({
        location: body.form.address,
        city: body.form.city,
        country: body.form.country,
        zipCode: body.form.zipCode.toString(),
      })
      body.form.addressId = addressCreate.id
      await this.eventService.update(body.id, body.form)
    }
  }

  // DELETE
}
