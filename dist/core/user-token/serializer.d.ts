import UserTokenEntity from "./entity";
import { IUserTokenSeriaizer } from "./interfaces";
export default class UserTokenSerializer implements IUserTokenSeriaizer {
    constructor();
    serialize(userToken: UserTokenEntity): Record<string, unknown>;
    serializeMany(userTokens: UserTokenEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map