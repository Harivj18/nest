import { DynamicModule, Module } from '@nestjs/common';
import { LoggerController } from './logger.controller';
import { LoggerService } from './logger.service';
import { LoggerOptions } from './interface/logger.interface';

@Module({})
export class LoggerModule {
  static forRoot(options: LoggerOptions): DynamicModule {
    return {
      module: LoggerModule,
      providers: [{
        provide: 'loggerInput',
        useValue: options
      },
        LoggerService
      ],
      exports: [LoggerService],
      global: true
    }
  }

  static forFeature(moduleName: string): DynamicModule {
    return {
      module: LoggerModule,
      providers: [
        {
          provide: 'featureName',
          useValue: moduleName
        }
      ]
    }
  }
}
