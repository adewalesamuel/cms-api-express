export default class LayoutBindingEntity {
    constructor(
        public id: number | null,
		public layout_type: string | null,
		public page_id: number | null,
		public section_ids: Record<string,unknown> | unknown[] | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}