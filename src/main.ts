import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DataSource } from 'typeorm';
import { eventWorker } from './workers/event.worker';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);

  const dataSource = app.get(DataSource);

  eventWorker(dataSource);
  console.log('Worker started...');
}
bootstrap();
