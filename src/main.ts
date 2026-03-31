import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configInfo = app.get(ConfigService);
  const port = configInfo.get('PORT') || 8101;
  console.log('App listening on Port', port);
  await app.listen(process.env.PORT ?? 8101);
}
bootstrap();
