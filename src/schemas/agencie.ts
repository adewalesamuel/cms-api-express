import * as z from "zod";

const agencieSchema = z.object({
	name: z.string().max(225),
	banner: z.string().max(225),
	location: z.string().max(225),
	phone: z.string().max(10),
	has_gab: z.boolean().optional().nullable().default(true),
	region_id: z.number().min(1).max(Number.MAX_SAFE_INTEGER),
	service_ids: z.object(),
	is_active: z.boolean().optional().nullable().default(true),
	
});

export default agencieSchema;