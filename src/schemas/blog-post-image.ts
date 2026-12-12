import * as z from "zod";

const blogPostImageSchema = z.object({
	blog_post_id: z.number().min(1).max(Number.MAX_SAFE_INTEGER),
	author_name: z.string().max(225),
	author_email: z.email().max(225),
	content: z.string().max(10_000_000).optional().nullable(),
	is_approved: z.boolean().optional().nullable().default(true),
	
});

export default blogPostImageSchema;