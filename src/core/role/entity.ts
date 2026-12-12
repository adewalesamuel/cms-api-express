export default class RoleEntity {
    constructor(
        public id: number | null,
		public label: string | null,
		public permission_ids: Record<string,unknown> | unknown[] | null,
		public is_active: boolean | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}