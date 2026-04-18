import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { EventsService } from './events.service';

@Controller('events')
export class EventsController {
  constructor(private eventsService: EventsService) {}

  @Post()
  create(@Body() body: any) {
    return this.eventsService.createEvent(body.userId, body);
  }

  @Get(':id')
  getEvent(@Param('id') id: string) {
    return this.eventsService.getEvent(id);
  }

  @Get()
  getAll() {
    return this.eventsService.getAllEvents();
  }
}
