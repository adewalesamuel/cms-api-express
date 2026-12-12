import * as z from "zod";

const blogCategorieSchema = z.object({
	slug: z.string().max(225).optional().nullable(),
	label: z.string().max(225),
	description: z.string().max(300).optional().nullable(),
	is_active: z.boolean().optional().nullable().default(true),
	
});

export default blogCategorieSchema;