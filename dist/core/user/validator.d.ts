import UserEntity from "./entity";
import { IUserValidator } from "./interfaces";
export default class UserValidator implements IUserValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): UserEntity;
}
//# sourceMappingURL=validator.d.ts.map