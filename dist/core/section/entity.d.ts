export default class SectionEntity {
    id: number | null;
    page_id: number | null;
    section_type: string | null;
    component: string | null;
    title: string | null;
    href: string | null;
    content: Record<string, unknown> | unknown[] | null;
    sort_order: number | null;
    is_active: boolean | null;
    createdAt: string | null;
    updatedAt: string | null;
    deletedAt: string | null;
    constructor(id: number | null, page_id: number | null, section_type: string | null, component: string | null, title: string | null, href: string | null, content: Record<string, unknown> | unknown[] | null, sort_order: number | null, is_active: boolean | null, createdAt: string | null, updatedAt: string | null, deletedAt: string | null);
}
//# sourceMappingURL=entity.d.ts.map