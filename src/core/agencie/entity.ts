export default class AgencieEntity {
    constructor(
        public id: number | null,
		public name: string | null,
		public banner: string | null,
		public location: string | null,
		public phone: string | null,
		public has_gab: boolean | null,
		public region_id: number | null,
		public service_ids: Record<string,unknown> | unknown[] | null,
		public is_active: boolean | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}