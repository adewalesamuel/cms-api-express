import UserEntity from "../user/entity";

export default class BlogPostEntity {
    constructor(
        public id: number | null,
		public user_id: number | null,
		public title: string | null,
		public slug: string | null,
		public excerpt: string | null,
		public content: string | null,
		public published_at: string | null,
		public is_active: boolean | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
		public user: UserEntity | null
    ) {}
}