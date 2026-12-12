export default class PopupEntity {
    constructor(
        public id: number | null,
		public page_id: number | null,
		public title: string | null,
		public content_type: string | null,
		public media_url: string | null,
		public link_url: string | null,
		public starts_at: string | null,
		public ends_at: string | null,
		public is_active: boolean | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}