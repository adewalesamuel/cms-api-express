export default class SectionTypeEntity {
    constructor(
        public id: number | null,
		public label: string | null,
		public code: string | null,
		public description: string | null,
		public allows_file_upload: boolean | null,
		public upload_profile: boolean | null,
		public sort_order: number | null,
		public is_active: boolean | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}