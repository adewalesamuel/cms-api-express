import * as z from "zod";
declare const requestAuditLogSchema: z.ZodObject<{
    user_id: z.ZodNumber;
    action: z.ZodEnum<{
        canceled: "canceled";
        pending: "pending";
        validated: "validated";
    }>;
    payload: z.ZodObject<{}, z.core.$strip>;
    http_method: z.ZodEnum<{
        canceled: "canceled";
        pending: "pending";
        validated: "validated";
    }>;
    path: z.ZodString;
    status_code: z.ZodNumber;
    duration_ms: z.ZodNumber;
    ip: z.ZodString;
    user_agent: z.ZodString;
}, z.core.$strip>;
export default requestAuditLogSchema;
//# sourceMappingURL=request-audit-log.d.ts.map