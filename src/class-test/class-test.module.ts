import { Module } from '@nestjs/common';
import { ClassTestController } from './class-test.controller';
import { ClassTestService } from './class-test.service';
import { TestClass } from './class-test.service';
import { UserModule } from 'src/user/user.module';
import { LoggerModule } from 'src/logger/logger.module';

@Module({
  imports: [LoggerModule.forFeature('classTestModule')],
  controllers: [ClassTestController],
  providers: [
    {
      provide: ClassTestService,
      useClass: TestClass
    },
    {
      provide: "key",
      useValue: "1234"
    }
  ]
})
export class ClassTestModule {}
