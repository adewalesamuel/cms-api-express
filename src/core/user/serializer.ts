import UserEntity from "./entity";
import { IUserSeriaizer } from "./interfaces";

export default class UserSerializer implements IUserSeriaizer {
    constructor(){}

    serialize(user: UserEntity): Record<string, unknown> {
        return {
            id: user.id,
			first_name: user.first_name,
			last_name: user.last_name,
			email: user.email,
			email_verified_at: user.email_verified_at,
			
        };
    }

    serializeMany(users: UserEntity[]): Record<string, unknown>[] {
        return users.map(this.serialize);
    }
}