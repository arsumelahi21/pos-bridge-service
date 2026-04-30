import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new HttpExceptionFilter());
  const configService = app.get(ConfigService);

  const port = configService.get<number>('PORT') || 3000;
  const logger = new Logger('Bootstrap');

  const config = new DocumentBuilder()
  .setTitle('POS Bridge API')
  .setDescription('Aggregator → POS Integration Service')
  .setVersion('1.0')
  .build();

const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup('api', app, document);
  

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  

  await app.listen(port);

  const baseUrl = `http://localhost:${port}`;

  logger.log('Application started successfully');
  logger.log(`Server running at: ${baseUrl}`);
  logger.log(`Swagger UI available at: ${baseUrl}/api`);
  
}
bootstrap();