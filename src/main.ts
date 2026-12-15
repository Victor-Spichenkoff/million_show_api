import {configDotEnvFile, Env} from "config/dotenv";
import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import * as process from 'node:process'
import { configureSwagger } from 'config/swaggerConfig'
import { PipeValidationConfig } from 'config/validationConfig'
import { ValidationPipe } from '@nestjs/common'
import { CustomBadRequestFilter } from 'global/error400Filter'

configDotEnvFile()//multi-file


async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  const port = process.env.PORT ?? 3000
  configureSwagger(app)

  // to use short error message:
  // app.useGlobalFilters(new ShortErrorFilter())
  app.useGlobalFilters(new CustomBadRequestFilter())
  app.useGlobalPipes(new ValidationPipe(PipeValidationConfig))


  app.enableCors({
    origin: Env.isLocalProductionOrDevelopment()  ?  '*' : [
        "https://million-show.vercel.app", "https://server-maintenance-page.vercel.app", "https://victor-spichenkoff.vercel.app"
    ],// for now, on production, it will only allow my own frontends, change it
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    credentials: true,
    // allowedHeaders: ['Content-Type', 'Authorization'],
  })

  await app.listen(port)

  console.log(`Environment: ${process.env.NODE_ENV}`)
  console.log(`Database used: ${process.env.DB_PATH}`)
  console.log("Running on: http://localhost:" + port + "/swagger")
}

bootstrap().then(_ => {})
