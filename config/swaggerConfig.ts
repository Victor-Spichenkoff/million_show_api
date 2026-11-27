import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

const config = new DocumentBuilder()
    .setTitle('Million Show API')
    .setDescription('Example API with all endpoints needed to create a questions games')
    .setVersion('1.3.1')
    .addBearerAuth()
    .build()

// colocar essa na main e receber o app
export const configureSwagger = (app: INestApplication<any>) => {
  const documentFactory = () => SwaggerModule.createDocument(app, config)

  // endpoint dele == swagger
  SwaggerModule.setup('swagger', app, documentFactory, {
    swaggerOptions: {
      persistAuthorization: true
    }
  })
}
