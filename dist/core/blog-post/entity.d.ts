import UserEntity from "../user/entity";
export default class BlogPostEntity {
    id: number | null;
    user_id: number | null;
    title: string | null;
    slug: string | null;
    excerpt: string | null;
    content: string | null;
    published_at: string | null;
    is_active: boolean | null;
    createdAt: string | null;
    updatedAt: string | null;
    deletedAt: string | null;
    user: UserEntity | null;
    constructor(id: number | null, user_id: number | null, title: string | null, slug: string | null, excerpt: string | null, content: string | null, published_at: string | null, is_active: boolean | null, createdAt: string | null, updatedAt: string | null, deletedAt: string | null, user: UserEntity | null);
}
//# sourceMappingURL=entity.d.ts.map