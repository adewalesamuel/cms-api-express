export default class SectionEntity {
    constructor(
        public id: number | null,
		public page_id: number | null,
		public section_type: string | null,
		public component: string | null,
		public title: string | null,
		public href: string | null,
		public content: Record<string,unknown> | unknown[] | null,
		public sort_order: number | null,
		public is_active: boolean | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}