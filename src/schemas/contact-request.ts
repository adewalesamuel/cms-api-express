import * as z from "zod";

const contactRequestSchema = z.object({
	last_name: z.string().max(225),
	first_name: z.string().max(225),
	email: z.email().max(225),
	phone: z.string().max(10),
	subject: z.string().max(225),
	message: z.string().max(10_000_000),
	status: z.enum(['pending', 'canceled', 'validated']),
	
});

export default contactRequestSchema;