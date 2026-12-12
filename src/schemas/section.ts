import * as z from "zod";

const sectionSchema = z.object({
	page_id: z.number().min(1).max(Number.MAX_SAFE_INTEGER),
	section_type: z.string().max(225),
	component: z.string().max(225),
	title: z.string().max(225),
	href: z.string().max(225).optional().nullable(),
	content: z.object().optional().nullable(),
	sort_order: z.number().min(Number.MIN_SAFE_INTEGER).max(Number.MAX_SAFE_INTEGER).optional().nullable().default(0),
	is_active: z.boolean().optional().nullable().default(true),
	
});

export default sectionSchema;