import * as z from "zod";

const menuSchema = z.object({
	label: z.string().max(225),
	slug: z.string().max(225).optional().nullable(),
	is_active: z.boolean().optional().nullable().default(true),
	
});

export default menuSchema;