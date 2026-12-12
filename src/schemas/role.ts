import * as z from "zod";

const roleSchema = z.object({
	label: z.string().max(225),
	permission_ids: z.array(
		z.number().min(1).max(Number.MAX_SAFE_INTEGER)
	),
	is_active: z.boolean().optional().nullable().default(true),
	
});

export default roleSchema;