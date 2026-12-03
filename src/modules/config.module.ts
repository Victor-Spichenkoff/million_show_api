import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import {DatabaseModule, dbConfig} from '../../config/dbConfig';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ControllersModule } from './controllers.module';
import { SeedingModule } from 'src/seeding/seeding.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      expandVariables: true,
      envFilePath: [`.env.${process.env.NODE_ENV || 'development'}`, '.env'],// fallback to .env
    }),
    DatabaseModule,
    // TypeOrmModule.forRoot(dbConfig),// old version of db
    ControllersModule,
    SeedingModule
  ],
})
export class ConfigModules {}
