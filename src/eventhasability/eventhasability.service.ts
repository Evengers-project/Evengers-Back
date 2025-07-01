import { Injectable } from "@nestjs/common"
import { CreateEventhasabilityDto } from "./dto/create-eventhasability.dto"

@Injectable()
export class EventhasabilityService {
  create(createEventhasabilityDto: CreateEventhasabilityDto) {
    return "This action adds a new eventhasability"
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
