
import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {

    getUser() {
        return ["dinesh", "dipak", "pratik"];
    }

}
