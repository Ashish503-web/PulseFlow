import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
import { Redis } from 'ioredis';

@Injectable()
export class QueueService {
  private queue: Queue;

  constructor() {
    const connection = new Redis({
      host: '127.0.0.1',
      port: 6379,
    });

    this.queue = new Queue('event-queue', {
      connection,
    });
  }

  async addEventJob(data: any) {
    await this.queue.add('process-event', data, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 2000,
      },
    });
  }
}
