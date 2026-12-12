import UserTokenEntity from "./entity";
import { IUserTokenValidator } from "./interfaces";
export default class UserTokenValidator implements IUserTokenValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): UserTokenEntity;
}
//# sourceMappingURL=validator.d.ts.map