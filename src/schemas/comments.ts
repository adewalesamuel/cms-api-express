import * as z from "zod";

const commentsSchema = z.object({
	author_name: z.string().max(225),
	author_email: z.email().max(225),
	content: z.string().max(10_000_000).optional().nullable(),
	
});

export default commentsSchema;