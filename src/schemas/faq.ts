import * as z from "zod";

const faqSchema = z.object({
	question: z.string().max(225),
	answer: z.string().max(225),
	category: z.enum(['pending', 'canceled', 'validated']),
	sort_order: z.number().min(Number.MIN_SAFE_INTEGER).max(Number.MAX_SAFE_INTEGER).optional().nullable().default(0),
	is_active: z.boolean().optional().nullable().default(true),
	
});

export default faqSchema;