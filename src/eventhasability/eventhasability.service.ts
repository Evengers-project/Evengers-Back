import { Injectable } from "@nestjs/common"
import { CreateEventHasAbilityDto } from "./dto/create-eventhasability.dto"
import { PrismaService } from "prisma/prisma.service"

@Injectable()
export class EventhasabilityService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createEventHasAbilityDto: CreateEventHasAbilityDto) {
    try {
      const { eventId, abilityId } = createEventHasAbilityDto
      await this.prisma.eventHasAbility.createMany({
        data: abilityId.map((id) => ({
          eventId,
          abilityId: id,
        })),
        skipDuplicates: true,
      })
    } catch (error) {}
  }

  async findAbilitiesExist(abilityIds: number[]): Promise<boolean> {
    const count = await this.prisma.ability.count({
      where: {
        id: { in: abilityIds },
      },
    })
    return count === abilityIds.length
  }

  findAll() {
    return `This action returns all eventhasability`
  }

  findOne(id: number) {
    return `This action returns a #${id} eventhasability`
  }

  update(id: number) {
    return `This action updates a #${id} eventhasability`
  }

  remove(id: number) {
    return `This action removes a #${id} eventhasability`
  }
}
