export default class ServiceEntity {
    constructor(
        public id: number | null,
		public name: string | null,
		public icon: string | null,
		public is_active: boolean | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}