export default class BlogCategorieEntity {
    constructor(
        public id: number | null,
		public slug: string | null,
		public label: string | null,
		public description: string | null,
		public is_active: boolean | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}