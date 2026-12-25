import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {

    private users = ['dinesh', 'dipak', 'pratik'];

    getUser(userId: string, orderId: string) {
        const user = this.users[parseInt(userId, 10) - 1];

        return {
            user: user ?? 'User not found',
            orderId: orderId
        };
    }
}