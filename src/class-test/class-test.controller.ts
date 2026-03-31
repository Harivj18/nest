import { Controller, Get } from '@nestjs/common';
import { ClassTestService, TestClass } from './class-test.service';

@Controller('test')
export class ClassTestController {
    constructor (private readonly classTest: ClassTestService) {}

    @Get() 
    mockTest() {
        return this.classTest.mockResponse()
    }

    @Get('/increment') 
    incrementDefault () {
        return this.classTest.incrementDefault()
    }
}
