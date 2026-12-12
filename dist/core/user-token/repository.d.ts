import { IUserTokenFactory, IUserTokenRepository } from "./interfaces";
import UserTokenEntity from "./entity";
export default class UserTokenRepository implements IUserTokenRepository {
    private readonly factory;
    constructor(factory: IUserTokenFactory);
    getAll(): Promise<UserTokenEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(UserTokenEntity[] | Record<string, any>)[]>;
    getAllByUserId(userId: number): Promise<UserTokenEntity[]>;
    getPaginatedByUserId(userId: number, page: number, pageSize: number): Promise<(UserTokenEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<UserTokenEntity | null>;
    getByUserId(id: number, userId: number): Promise<UserTokenEntity | null>;
    save(userToken: UserTokenEntity): Promise<UserTokenEntity>;
    update(id: number, userToken: UserTokenEntity): Promise<UserTokenEntity>;
    delete(id: number): Promise<UserTokenEntity>;
}
//# sourceMappingURL=repository.d.ts.map