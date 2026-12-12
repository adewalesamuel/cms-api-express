import * as z from "zod";

const userTokenSchema = z.object({
	user_id: z.number().min(1).max(Number.MAX_SAFE_INTEGER),
	jti: z.string().max(225),
	ip: z.string().max(225),
	user_agent: z.string().max(225),
	expires_at: z.date(),
	revoked_at: z.date(),
	
});

export default userTokenSchema;