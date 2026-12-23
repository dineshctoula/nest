
import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('user')
export class UsersController {

    constructor(private readonly usersService: UsersService) {}

    @Get()
    getUsers() {
        return this.usersService.getUser();
    }


    @Get('profile')
    getProfile() {
    return { name: 'John Doe', age: 30, email: 'john.doe@example.com' };
}       
}
