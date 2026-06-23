// import { NestFactory } from '@nestjs/core';
// import { AppModule } from './app.module';
// import { ValidationPipe } from '@nestjs/common';
// import { createRouteHandler } from 'uploadthing/express';
// import { uploadRouter } from './uploadthing/upload-router';
// import { NestExpressApplication } from '@nestjs/platform-express';

// async function bootstrap() {
//   const app = await NestFactory.create<NestExpressApplication>(AppModule, {
//     rawBody: true,
//   });

//   app.enableCors();
//   app.setGlobalPrefix('api'); // /api/....
//   app.useGlobalPipes(
//     new ValidationPipe({
//       whitelist: true,
//       forbidNonWhitelisted: true,
//       transform: true,
//     }),
//   );

//   app.use(
//     '/api/uploadthing',
//     createRouteHandler({
//       router: uploadRouter,
//       config: {
//         token: process.env.UPLOADTHING_TOKEN!,
//       },
//     }),
//   );

//   const port = process.env.PORT ?? 3000;

//   await app.listen(port);
//   console.log(`API running on port ${port}`);

// }
// void bootstrap();

import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  // CORS
  app.enableCors({
    origin: true,
    credentials: true,
  });

  // Global API prefix (optional)
  // app.setGlobalPrefix('api');

  const port = process.env.PORT || 3000;

  await app.listen(port);

  console.log(`API running on port ${port}`);
}

bootstrap();