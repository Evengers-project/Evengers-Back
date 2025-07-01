import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EventhasabilityService } from './eventhasability.service';
import { CreateEventhasabilityDto } from './dto/create-eventhasability.dto';

@Controller('eventhasability')
export class EventhasabilityController {
  constructor(private readonly eventhasabilityService: EventhasabilityService) {}

  @Post()
  create(@Body() createEventhasabilityDto: CreateEventhasabilityDto) {
    return this.eventhasabilityService.create(createEventhasabilityDto);
  }

  @Get()
  findAll() {
    return this.eventhasabilityService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.eventhasabilityService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body()) {
    return this.eventhasabilityService.update(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.eventhasabilityService.remove(+id);
  }
}
