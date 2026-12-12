import UserToken from "../../models/user-token";
import UserTokenEntity from "./entity";
import { IUserTokenFactory } from "./interfaces";
export default class UserTokenFactory implements IUserTokenFactory {
    constructor();
    entityToModel(userToken: UserTokenEntity): UserToken;
    modelToEntity(model: UserToken): UserTokenEntity;
}
//# sourceMappingURL=factory.d.ts.map