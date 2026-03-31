import { forwardRef, Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { ConfigService } from '@nestjs/config';
import { ClassTestModule } from 'src/class-test/class-test.module';

@Module({
    imports: [],
    controllers: [UserController],
    providers: [
        {
            provide: "ENV_CONFIG",
            inject: [ConfigService],
            useFactory: (config: ConfigService) => {
                return config.get('appInfo')
            }
        },
        UserService
    ]
})
export class UserModule {
    
}
