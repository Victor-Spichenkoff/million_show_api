import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import * as path from 'node:path';
import {configDotEnvFile} from "./dotenv";

configDotEnvFile()

export const dbConfig: TypeOrmModuleOptions = {
  type: 'sqlite',
  database: process.env.DB_PATH,
  entities: [path.join(__dirname, "..", "models/**.model{.js,.ts}")],
  synchronize: true
}
