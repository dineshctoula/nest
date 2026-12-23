import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('user')
export class UsersController {

    constructor(private readonly usersService: UsersService) {}

    @Get()
    getUsers() {
        return this.usersService.getUser();
    }
    @Get('count')
    getCount() {
        return { totalUsers: this.usersService.getTotalUser() };
    }
}