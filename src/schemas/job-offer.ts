import * as z from "zod";

const jobOfferSchema = z.object({
	job_id: z.number().min(1).max(Number.MAX_SAFE_INTEGER),
	title: z.string().max(225),
	location: z.string().max(225).optional().nullable(),
	level: z.string().max(225).optional().nullable(),
	description: z.string().max(10_000_000),
	employment_type: z.enum(['pending', 'canceled', 'validated']),
	salary: z.string().max(225),
	publication_date: z.date().optional().nullable().default(new Date()),
	expiration_date: z.date(),
	is_active: z.boolean().optional().nullable().default(true),
	
});

export default jobOfferSchema;