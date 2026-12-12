import * as z from "zod";

const productSchema = z.object({
	banner: z.string().max(225).optional().nullable(),
	title: z.string().max(225),
	description: z.string().max(10_000_000).optional().nullable(),
	is_active: z.boolean().optional().nullable().default(true),
	
});

export default productSchema;