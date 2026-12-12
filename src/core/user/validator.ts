import userSchema from "../../schemas/user";
import UserEntity from "./entity";
import { IUserValidator } from "./interfaces";

export default class UserValidator implements IUserValidator {
    private readonly schema = userSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): UserEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new UserEntity(
            null,
            validated.first_name ?? null,
			validated.last_name ?? null,
			validated.email ?? null,
			validated.email_verified_at?.toLocaleDateString() || null,
			validated.password ?? null,
			null,
            null,
            null
        );
    }
}