import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from './users/user.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'habib',
  password: 'password',
  database: 'nest_db',
  synchronize: false,
  entities: [User],
  migrations: ['src/migrations/*.ts'],
});
