import UserTokenEntity from "./entity";
import { IUserTokenRepository, IUserTokenService } from "./interfaces";
export default class UserTokenService implements IUserTokenService {
    private readonly repository;
    constructor(repository: IUserTokenRepository);
    getAll(): Promise<UserTokenEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(UserTokenEntity[] | Record<string, any>)[]>;
    getAllByUserId(userId: number): Promise<UserTokenEntity[]>;
    getPaginatedByUserId(userId: number, page: number, pageSize: number): Promise<(UserTokenEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<UserTokenEntity>;
    findByUserId(id: number, userId: number): Promise<UserTokenEntity>;
    save(validated: UserTokenEntity): Promise<UserTokenEntity>;
    saveByUserId(validated: UserTokenEntity, userId: number): Promise<UserTokenEntity>;
    update(id: number, validated: UserTokenEntity): Promise<UserTokenEntity>;
    updateByUserId(id: number, validated: UserTokenEntity, userId: number): Promise<UserTokenEntity>;
    delete(id: number): Promise<UserTokenEntity>;
    deleteByUserId(id: number, userId: number): Promise<UserTokenEntity>;
}
//# sourceMappingURL=service.d.ts.map