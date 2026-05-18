import 'dotenv/config';
import helmet from 'helmet';
import { join } from 'path';
import { AppModule } from './app.module';
import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.use(cookieParser());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    }),
  );

  app.enableCors({
    origin: process.env.FRONTEND_URL ?? 'http://localhost:3000',
    credentials: true,
  });

  // ── Swagger ─────────────────────────────────────────────────────
  const config = new DocumentBuilder()
    .setTitle('Akhashan API')
    .setDescription(
      'Home Page Content Management System — Admin & Public endpoints',
    )
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token from cookie (auth_token)',
        in: 'cookie',
      },
      'access-token',
    )
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentFactory, {
    customSiteTitle: 'Akhashan API Docs',
  });

  // NOTE: No setGlobalPrefix — every controller already defines its
  // full path (e.g. 'api/admin/...', 'api/...'). Using a global prefix
  // would double-prefix all routes.

  app.useStaticAssets(join(process.cwd(), 'uploads'), {
    prefix: '/uploads/',
    setHeaders: (res) => {
      res.setHeader(
        'Access-Control-Allow-Origin',
        process.env.FRONTEND_URL ?? 'http://localhost:3000',
      );
    },
  });

  await app.listen(process.env.PORT ?? 5000);
}
bootstrap();
