import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { User } from './interfaces/user.interface';
import { ClassTestService } from 'src/class-test/class-test.service';
import { LoggerService } from 'src/logger/logger.service';
@Injectable()
export class UserService {
    
    constructor (@Inject('ENV_CONFIG') private envConfig: any, private logger: LoggerService) {}

    private userData : User[] = [
        {
            "id": 1,
            "Username" : "Hari"
        }
    ]

    ListUserData () : User[] {
        this.logger.log('User Listed')
        return this.userData;
    }

    InsertUserData (data: User): User[] {
        this.userData.push(data)
        return this.userData
    }

    fetchUserData (id: number) : User {
        const filterUser = this.userData.filter(user => user.id === id)
        return filterUser[0]
    }

    fetchEnvironmentInfo () : any {
        return this.envConfig
    }
    
}
