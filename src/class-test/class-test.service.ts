import { forwardRef, Inject, Injectable, Scope } from '@nestjs/common';
import { LoggerService } from 'src/logger/logger.service';
import { User } from 'src/user/interfaces/user.interface';
import { UserService } from 'src/user/user.service';

@Injectable({scope: Scope.REQUEST})
export class ClassTestService {
    private count: number = 0;

    mockResponse () {
        return 'OG Working Fine'
    }
    incrementDefault () : number {
        this.count++;
        return this.count;
    }
}

@Injectable({scope: Scope.TRANSIENT})
export class TestClass {
    constructor (@Inject("key") private readonly apiKey: string, private logger: LoggerService) {}
    mockResponse () {
        this.logger.log('Class Test Log Created')
        return `MockFunction Working Fine - ${this.apiKey}`
    }

    private count: number = 0;

    incrementDefault () : number {
        this.count++;
        return this.count;
    }
}