import * as z from "zod";

const jobApplicationSchema = z.object({
	last_name: z.string().max(225),
	first_name: z.string().max(225),
	email: z.email().max(225),
	phone: z.string().max(10),
	job_offer_id: z.number().min(1).max(Number.MAX_SAFE_INTEGER),
	message: z.string().max(10_000_000),
	cover_letter_url: z.string().max(225),
	cv_url: z.string().max(225),
	
});

export default jobApplicationSchema;