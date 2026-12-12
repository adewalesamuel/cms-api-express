export default class RequestAuditLogEntity {
    id: number | null;
    user_id: number | null;
    action: string | null;
    payload: Record<string, unknown> | unknown[] | null;
    http_method: string | null;
    path: string | null;
    status_code: number | null;
    duration_ms: number | null;
    ip: string | null;
    user_agent: string | null;
    createdAt: string | null;
    updatedAt: string | null;
    deletedAt: string | null;
    constructor(id: number | null, user_id: number | null, action: string | null, payload: Record<string, unknown> | unknown[] | null, http_method: string | null, path: string | null, status_code: number | null, duration_ms: number | null, ip: string | null, user_agent: string | null, createdAt: string | null, updatedAt: string | null, deletedAt: string | null);
}
//# sourceMappingURL=entity.d.ts.map