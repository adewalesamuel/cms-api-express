import * as z from "zod";

const mediaSchema = z.object({
	kind: z.enum(['pending', 'canceled', 'validated']),
	original_name: z.string().max(225),
	mime_type: z.enum(['pending', 'canceled', 'validated']),
	size_in_bytes: z.number().min(0).max(Number.MAX_SAFE_INTEGER),
	url: z.string().max(225),
	
});

export default mediaSchema;