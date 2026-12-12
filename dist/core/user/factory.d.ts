import User from "../../models/user";
import UserEntity from "./entity";
import { IUserFactory } from "./interfaces";
export default class UserFactory implements IUserFactory {
    constructor();
    entityToModel(user: UserEntity): User;
    modelToEntity(model: User): UserEntity;
}
//# sourceMappingURL=factory.d.ts.map