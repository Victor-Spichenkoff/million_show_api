import {TypeOrmModule, TypeOrmModuleOptions} from '@nestjs/typeorm';
import * as path from 'node:path';
import {configDotEnvFile} from "./dotenv";
import {Module} from "@nestjs/common";
import {ConfigModule, ConfigService} from "@nestjs/config";

configDotEnvFile()

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'sqlite',
        database: config.get<string>('DB_PATH'),
        entities: [path.join(__dirname, '..', 'models/**.model{.js,.ts}')],
        synchronize: true,
      }),
    }),
  ],
})
export class DatabaseModule {}


export const dbConfig: TypeOrmModuleOptions = {
  type: 'sqlite',
  database: process.env.DB_PATH,
  entities: [path.join(__dirname, "..", "models/**.model{.js,.ts}")],
  synchronize: true
}
