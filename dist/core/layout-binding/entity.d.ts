export default class LayoutBindingEntity {
    id: number | null;
    layout_type: string | null;
    page_id: number | null;
    section_ids: Record<string, unknown> | unknown[] | null;
    createdAt: string | null;
    updatedAt: string | null;
    deletedAt: string | null;
    constructor(id: number | null, layout_type: string | null, page_id: number | null, section_ids: Record<string, unknown> | unknown[] | null, createdAt: string | null, updatedAt: string | null, deletedAt: string | null);
}
//# sourceMappingURL=entity.d.ts.map