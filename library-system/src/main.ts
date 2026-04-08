import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable validation
  app.useGlobalPipes(new ValidationPipe());

  // Setup Swagger
  const config = new DocumentBuilder()
    .setTitle('Library Management System API')
    .setDescription(
      'A comprehensive library management system API built with NestJS, TypeORM, and PostgreSQL following Domain-Driven Design principles',
    )
    .setVersion('1.0.0')
    .addTag('Books', 'Book management endpoints')
    .addTag('Members', 'Member management endpoints')
    .addTag('Borrowing', 'Book borrowing and returning endpoints')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Server is running on http://localhost:${port}`);
  console.log(`API documentation: http://localhost:${port}/api/docs`);
}
bootstrap();
