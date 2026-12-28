import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';

@Controller('users')
export class UsersController {

    @Get()
    getUser() {
        return ["dinesh", "dipak"];
    }

    @Post()
    @HttpCode(200)
    createUser(@Body('name') name: string) {
        return {
            success: true,
            message: "user created successfully",
            data: {
                name,
                
            }
        };
    }
}