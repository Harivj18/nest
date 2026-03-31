import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { ConfigModule } from '@nestjs/config';
import envConfig from './config/env.config';
import { validationSchema } from './config/validationSchema';
import { ClassTestModule } from './class-test/class-test.module';
import { LoggerModule } from './logger/logger.module';

@Module({
  imports: [
    UserModule,
    ConfigModule.forRoot({
      isGlobal: true,
      expandVariables: true,
      validationSchema,
      load: [envConfig]
    }),
    LoggerModule.forRoot({
      appName: 'NestApp',
      timestamp: true
    }),
    ClassTestModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
