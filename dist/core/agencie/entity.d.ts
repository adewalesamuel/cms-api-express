export default class AgencieEntity {
    id: number | null;
    name: string | null;
    banner: string | null;
    location: string | null;
    phone: string | null;
    has_gab: boolean | null;
    region_id: number | null;
    service_ids: Record<string, unknown> | unknown[] | null;
    is_active: boolean | null;
    createdAt: string | null;
    updatedAt: string | null;
    deletedAt: string | null;
    constructor(id: number | null, name: string | null, banner: string | null, location: string | null, phone: string | null, has_gab: boolean | null, region_id: number | null, service_ids: Record<string, unknown> | unknown[] | null, is_active: boolean | null, createdAt: string | null, updatedAt: string | null, deletedAt: string | null);
}
//# sourceMappingURL=entity.d.ts.map