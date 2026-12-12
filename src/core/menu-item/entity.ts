export default class MenuItemEntity {
    constructor(
        public id: number | null,
		public menu_id: number | null,
		public label: string | null,
		public url: string | null,
		public sort_order: number | null,
		public is_active: boolean | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}