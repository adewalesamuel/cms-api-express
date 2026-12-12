export default class RoleEntity {
    id: number | null;
    label: string | null;
    permission_ids: Record<string, unknown> | unknown[] | null;
    is_active: boolean | null;
    createdAt: string | null;
    updatedAt: string | null;
    deletedAt: string | null;
    constructor(id: number | null, label: string | null, permission_ids: Record<string, unknown> | unknown[] | null, is_active: boolean | null, createdAt: string | null, updatedAt: string | null, deletedAt: string | null);
}
//# sourceMappingURL=entity.d.ts.map