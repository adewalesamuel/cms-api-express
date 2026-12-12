import * as z from "zod";

const pageSchema = z.object({
	title: z.string().max(225),
	slug: z.string().max(225).optional().nullable(),
	meta_title: z.string().max(225),
	meta_description: z.string().max(300),
	is_active: z.boolean().optional().nullable().default(true),
	
});

export default pageSchema;