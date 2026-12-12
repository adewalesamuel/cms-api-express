export default class MediaEntity {
    constructor(
        public id: number | null,
		public kind: string | null,
		public original_name: string | null,
		public mime_type: string | null,
		public size_in_bytes: number | null,
		public url: string | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}