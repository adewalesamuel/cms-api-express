import UserEntity from "../user/entity";
import UserTokenEntity from "./entity";
import { IUserTokenSeriaizer } from "./interfaces";

export default class UserTokenSerializer implements IUserTokenSeriaizer {
    constructor(){}

    serialize(userToken: UserTokenEntity): Record<string, unknown> {
        return {
            id: userToken.id,
			user_id: userToken.user_id,
			jti: userToken.jti,
			ip: userToken.ip,
			user_agent: userToken.user_agent,
			expires_at: userToken.expires_at,
			revoked_at: userToken.revoked_at,
            user: !userToken.user ? null : {
                id: userToken.user.id,
                first_name: userToken.user.first_name,
                last_name: userToken.user.last_name,
            } as UserEntity
			
        };
    }

    serializeMany(userTokens: UserTokenEntity[]): Record<string, unknown>[] {
        return userTokens.map(this.serialize);
    }
}