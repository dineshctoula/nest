
import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
    private users = ["dinesh", "dipak", "pratik"];

    getUser() {
        return this.users
    }
    getTotalUser() {
        return this.users.length;
    }

}
