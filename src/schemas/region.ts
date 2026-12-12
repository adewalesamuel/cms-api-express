import * as z from "zod";

const regionSchema = z.object({
	name: z.string().max(225),
	is_active: z.boolean().optional().nullable().default(true),
	
});

export default regionSchema;