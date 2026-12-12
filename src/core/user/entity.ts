export default class UserEntity {
    constructor(
        public id: number | null,
		public first_name: string | null,
		public last_name: string | null,
		public email: string | null,
		public email_verified_at: string | null,
		public password: string | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}