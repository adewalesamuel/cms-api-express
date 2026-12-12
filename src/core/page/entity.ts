export default class PageEntity {
    constructor(
        public id: number | null,
		public title: string | null,
		public slug: string | null,
		public meta_title: string | null,
		public meta_description: string | null,
		public is_active: boolean | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}