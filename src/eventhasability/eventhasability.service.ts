import { Injectable } from '@nestjs/common';

@Injectable()
export class EventhasabilityService {
  create() {
    return 'This action adds a new eventhasability';
  }

  findAll() {
    return `This action returns all eventhasability`;
  }

  findOne(id: number) {
    return `This action returns a #${id} eventhasability`;
  }

  update(id: number) {
    return `This action updates a #${id} eventhasability`;
  }

  remove(id: number) {
    return `This action removes a #${id} eventhasability`;
  }
}
