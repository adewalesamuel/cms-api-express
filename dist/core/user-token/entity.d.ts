import UserEntity from "../user/entity";
export default class UserTokenEntity {
    id: number | null;
    user_id: number | null;
    jti: string | null;
    ip: string | null;
    user_agent: string | null;
    expires_at: string | null;
    revoked_at: string | null;
    createdAt: string | null;
    updatedAt: string | null;
    deletedAt: string | null;
    user: UserEntity | null;
    constructor(id: number | null, user_id: number | null, jti: string | null, ip: string | null, user_agent: string | null, expires_at: string | null, revoked_at: string | null, createdAt: string | null, updatedAt: string | null, deletedAt: string | null, user: UserEntity | null);
}
//# sourceMappingURL=entity.d.ts.map