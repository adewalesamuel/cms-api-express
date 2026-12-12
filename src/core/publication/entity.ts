export default class PublicationEntity {
    constructor(
        public id: number | null,
		public image_url: string | null,
		public title: string | null,
		public description: string | null,
		public is_active: boolean | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}