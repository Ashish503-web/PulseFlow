import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'Secure@123#!',
  database: 'pulseflow',
  autoLoadEntities: true,
  synchronize: true,
};
