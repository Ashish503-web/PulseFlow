import { Worker } from "bullmq";
import { DataSource } from "typeorm";
import { Event } from '../events/event.entity';
import { Redis } from 'ioredis';

const connection = new Redis({
  host: '127.0.0.1',
  port: 6379,
  maxRetriesPerRequest: null,
});

export const eventWorker = (dataSource: DataSource) => {
  const worker = new Worker(
    'event-queue',
    async (job) => {
      const eventRepository = dataSource.getRepository(Event);

      const { eventId } = job.data;
      console.log('processing event:', eventId);

      await eventRepository.update(eventId, {
        status: 'processing',
      });

      await new Promise((resolve) => setTimeout(resolve, 3000));

      await eventRepository.update(eventId, {
        status: 'completed',
      });
      console.log('Completed event:', eventId);
    },
    {
      connection,
    },
  );

  worker.on('failed', (job, err) => {
    console.error('Job failed:', job?.id, err);
  });
  return worker;
};
