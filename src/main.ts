import {
  ClassSerializerInterceptor,
  INestApplication,
  Logger,
  ValidationPipe,
  VersioningType,
} from '@nestjs/common';
import { NestFactory, Reflector } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import bodyParser from 'body-parser';
import cors from 'cors';
import basicAuth from 'express-basic-auth';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(cors());
  app.enableVersioning({
    defaultVersion: '1',
    prefix: 'api/v',
    type: VersioningType.URI,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));
  setupSwagger(app);

  app.use(bodyParser.json({ limit: '100mb' }));
  app.use(bodyParser.urlencoded({ limit: '100mb', extended: true }));

  app.enableCors({
    origin: process.env.CORS_ORIGIN,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: true,
  });

  await app.listen(3000, '0.0.0.0');
  Logger.log(`Application is running on: ${await app.getUrl()}`);
  Logger.log(`API Docs: ${await app.getUrl()}/api-docs`);
}

function setupSwagger(app: INestApplication<any>) {
  app.use(
    '/api-docs',
    basicAuth({
      challenge: true,
      users: { zillow: 'Zillowat123' },
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Zillow API Documentation')
    .setVersion('1.0.0')
    .addBearerAuth()
    .addServer('http://localhost:3000', 'localhost')
    .addServer('https://api-staging.zillow.vn', 'staging')
    .addServer('https://api.zillow.vn', 'production')
    .build();

  const documentFactory = () =>
    SwaggerModule.createDocument(app, config, {
      operationIdFactory: (controllerKey: string, methodKey: string) => {
        // The version is often not directly available here,
        // so this factory is primarily useful if the controller key
        // itself is version-specific (e.g., CatsV1Controller)
        return `${controllerKey}_${methodKey}`;
      },
    });

  SwaggerModule.setup('api-docs', app, documentFactory, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });
}
void bootstrap();
