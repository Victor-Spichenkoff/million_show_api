// src/data-source.ts
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import * as path from 'path';

// Carrega explicitamente o arquivo .env correspondente com base em NODE_ENV
const envFile = `.env.${process.env.NODE_ENV || ''}`;
config({ path: path.resolve(process.cwd(), envFile) });

export const AppDataSource = new DataSource({
    type: 'sqlite',
    database: process.env.DB_PATH ?? "",
    entities: [path.join(__dirname, '..', 'models/**.model{.js,.ts}')],
    synchronize: true,
});
