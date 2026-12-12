import UserEntity from "./entity";
import { IUserSeriaizer } from "./interfaces";
export default class UserSerializer implements IUserSeriaizer {
    constructor();
    serialize(user: UserEntity): Record<string, unknown>;
    serializeMany(users: UserEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map