import * as z from "zod";

const userSchema = z.object({
	first_name: z.string().max(225),
	last_name: z.string().max(225),
	email: z.email().max(225),
	email_verified_at: z.date().optional().nullable(),
	password: z.string().max(225),
	
});

export default userSchema;