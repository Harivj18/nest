import { Inject, Injectable, Optional } from '@nestjs/common';
import { optional } from 'joi';

@Injectable()
export class LoggerService {
    constructor (@Inject('loggerInput') private rootOptions: any,
    @Optional() @Inject('featureName') private featureOptions?: string) {}

    log (message: string) {
        const timestamp = this.rootOptions.timestamp ? new Date() : ''

        const featureName = this.featureOptions ?? '';
        console.log('featureName',featureName);
        
        console.log(`${timestamp} ${this.rootOptions.appName} [${featureName}] - ${message}`);
    }
}
