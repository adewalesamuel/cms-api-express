import * as z from "zod";

const serviceSchema = z.object({
	name: z.string().max(225),
	icon: z.string().max(225),
	is_active: z.boolean().optional().nullable().default(true),
	
});

export default serviceSchema;