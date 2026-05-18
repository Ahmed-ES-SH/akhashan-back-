import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || 'postgres',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || 'app_user',
  password: process.env.DB_PASSWORD || 'strong_password',
  database: process.env.DB_NAME || 'app_db',
  autoLoadEntities: true,
  synchronize: process.env.NODE_ENV !== 'production',
};
