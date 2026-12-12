export default class CommentsEntity {
    constructor(
        public id: number | null,
		public author_name: string | null,
		public author_email: string | null,
		public content: string | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}