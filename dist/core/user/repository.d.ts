import { IUserFactory, IUserRepository } from "./interfaces";
import UserEntity from "./entity";
export default class UserRepository implements IUserRepository {
    private readonly factory;
    constructor(factory: IUserFactory);
    getAll(): Promise<UserEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(UserEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<UserEntity | null>;
    save(user: UserEntity): Promise<UserEntity>;
    update(id: number, user: UserEntity): Promise<UserEntity>;
    delete(id: number): Promise<UserEntity>;
}
//# sourceMappingURL=repository.d.ts.map