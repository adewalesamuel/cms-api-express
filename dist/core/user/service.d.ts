import UserEntity from "./entity";
import { IUserRepository, IUserService } from "./interfaces";
export default class UserService implements IUserService {
    private readonly repository;
    constructor(repository: IUserRepository);
    getAll(): Promise<UserEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(UserEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<UserEntity>;
    save(validated: UserEntity): Promise<UserEntity>;
    update(id: number, validated: UserEntity): Promise<UserEntity>;
    delete(id: number): Promise<UserEntity>;
}
//# sourceMappingURL=service.d.ts.map