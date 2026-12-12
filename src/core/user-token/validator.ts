import userTokenSchema from "../../schemas/user-token";
import UserTokenEntity from "./entity";
import { IUserTokenValidator } from "./interfaces";

export default class UserTokenValidator implements IUserTokenValidator {
    private readonly schema = userTokenSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): UserTokenEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new UserTokenEntity(
            null,
            validated.user_id ?? null,
			validated.jti ?? null,
			validated.ip ?? null,
			validated.user_agent ?? null,
			validated.expires_at?.toLocaleDateString() || null,
			validated.revoked_at?.toLocaleDateString() || null,
			null,
            null,
            null,
            null,
        );
    }
}