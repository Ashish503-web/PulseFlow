import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Event } from './event.entity';
import { UsersService } from '../users/users.service';
import { QueueService } from 'src/queue/queue.service';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private eventRepository: Repository<Event>,
    private usersService: UsersService,
    private queueService: QueueService,
  ) {}

  async createEvent(userId: string, data: any) {
    const user = await this.usersService.findById(userId);

    if (!user) {
      throw new Error('User not found');
    }
    const event = this.eventRepository.create({
      type: data.type,
      payload: data.payload,
      user: user,
    });

    const savedEvent = await this.eventRepository.save(event);
    await this.queueService.addEventJob({
      eventId: savedEvent.id,
      type: savedEvent.type,
      payload: savedEvent.payload,
    });

    return {
      eventId: savedEvent.id,
      type: savedEvent.type,
      payload: savedEvent.payload,
    };
  }

  async getEvent(id: string) {
    return this.eventRepository.findOne({ where: { id } });
  }

  async getAllEvents() {
    return this.eventRepository.find();
  }
}
