import * as z from "zod";

const blogPostSchema = z.object({
	user_id: z.number().min(1).max(Number.MAX_SAFE_INTEGER),
	title: z.string().max(225),
	slug: z.string().max(225).optional().nullable(),
	excerpt: z.string().max(300),
	content: z.string().max(10_000_000).optional().nullable(),
	published_at: z.date().optional().nullable().default(new Date()),
	is_active: z.boolean().optional().nullable().default(true),
	
});

export default blogPostSchema;