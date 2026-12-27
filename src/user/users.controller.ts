import { Body, Controller, Get, Post } from '@nestjs/common';

@Controller('users')
export class UsersController {

    @Post()
    createUser(@Body() body: any) {
        return {
            name: body.name,
            email: body.email,
        };
    }

    @Get()
    getUser() {
        return "all users";
    }
}