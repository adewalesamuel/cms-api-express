import * as z from "zod";

const requestAuditLogSchema = z.object({
	user_id: z.number().min(1).max(Number.MAX_SAFE_INTEGER),
	action: z.enum(['pending', 'canceled', 'validated']),
	payload: z.object(),
	http_method: z.enum(['pending', 'canceled', 'validated']),
	path: z.string().max(225),
	status_code: z.number().min(0).max(600),
	duration_ms: z.number().min(0).max(Number.MAX_SAFE_INTEGER),
	ip: z.string().max(225),
	user_agent: z.string().max(225),
	
});

export default requestAuditLogSchema;