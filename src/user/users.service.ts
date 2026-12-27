import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {

    getUsers(city: string, role: string) {
        return {
            city: city,
            role: role
        };
    }
}