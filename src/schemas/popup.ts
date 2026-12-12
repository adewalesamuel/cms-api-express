import * as z from "zod";

const popupSchema = z.object({
	page_id: z.number().min(1).max(Number.MAX_SAFE_INTEGER),
	title: z.string().max(225),
	content_type: z.enum(['pending', 'canceled', 'validated']),
	media_url: z.string().max(225),
	link_url: z.string().max(225),
	starts_at: z.date(),
	ends_at: z.date(),
	is_active: z.boolean().optional().nullable().default(true),
	
});

export default popupSchema;