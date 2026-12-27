import { Controller, Get, Query } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {

    constructor(private readonly usersService: UsersService) {}

    @Get()
    getUsers(
        @Query('city')  city: string ,
        @Query('role') role: string,
        // @Query('limit') limit: string
    ) {
        return this.usersService.getUsers(city, role);
    }
}