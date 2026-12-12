import * as z from "zod";

const jobSchema = z.object({
	title: z.string().max(225),
	description: z.string().max(10_000_000),
	is_active: z.boolean().optional().nullable().default(true),
	
});

export default jobSchema;