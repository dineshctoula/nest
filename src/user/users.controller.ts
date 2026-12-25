import { Controller, Get, Param } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('user')
export class UsersController {

    constructor(private readonly usersService: UsersService) {}

    @Get(':userId/order/:orderId')
    getUser(
        @Param('userId') userId: string,
        @Param('orderId') orderId: string
    ) {
        return this.usersService.getUser(userId, orderId);
    }
}