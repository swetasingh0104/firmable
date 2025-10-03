import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Company } from 'src/company/entities/company.entity';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'mysql',
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3307, // default to 3307
        username: process.env.DB_USERNAME || 'firmable_user',
        password: process.env.DB_PASSWORD || 'firmable_pass',
        database: process.env.DB_NAME || 'firmable',
        entities: [Company],
        synchronize: true,
        logging: true,
      }),
    }),
  ],
})
export class DatabaseModule {}
