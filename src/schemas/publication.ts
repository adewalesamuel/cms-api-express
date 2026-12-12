import * as z from "zod";

const publicationSchema = z.object({
	image_url: z.string().max(225),
	title: z.string().max(225),
	description: z.string().max(10_000_000).optional().nullable(),
	is_active: z.boolean().optional().nullable().default(true),
	
});

export default publicationSchema;