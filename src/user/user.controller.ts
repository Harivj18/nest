import { Body, Controller, Get, Param, ParseIntPipe, Post, Query, ValidationPipe } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './interfaces/user.interface';
import { userDTO } from './dto/user.dto';
import { agent } from 'supertest';

@Controller('user')
export class UserController {
    constructor (private readonly userService: UserService) {}

    @Get() 
    checkUserService () {
        return 'UserInfo'
    }

    @Get('/endpoint') 
    TestEndPoint () {
        return 'Endpoint Working'
    }

    @Get('/listuserdata')
    GetUserInfo (): any {
        return this.userService.ListUserData()
    }

    @Post('/insertData')
    PostUserData (@Body () data: User) : User[] {
        return this.userService.InsertUserData(data)
    } 

    @Get('/fetchUser/:id')
    FetchUserParam(@Param ('id', ParseIntPipe) id: number) : User {
        return this.userService.fetchUserData(id)
    }

    @Get('/fetchQueryUser')
    FetchUserQuery(@Query('id', ParseIntPipe) id: number) : User {        
        return this.userService.fetchUserData(id)
    }

    @Get('/showappInfo')
    showAppInfo() : any {
        return this.userService.fetchEnvironmentInfo()
    }

    @Post('/testDTO')
    testDTO(@Body (new ValidationPipe()) data: userDTO): userDTO {
        return data
    }

    // @Post('/testPipe')
    // testPipe(@Body (age, ) age: number) {
    //     return data
    // }

}

