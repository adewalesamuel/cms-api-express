import UserEntity from "../user/entity";

export default class UserTokenEntity {
    constructor(
        public id: number | null,
		public user_id: number | null,
		public jti: string | null,
		public ip: string | null,
		public user_agent: string | null,
		public expires_at: string | null,
		public revoked_at: string | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
		public user: UserEntity | null
    ) {}
}