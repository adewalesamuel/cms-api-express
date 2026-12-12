import * as z from "zod";

const sectionTypeSchema = z.object({
	label: z.string().max(225),
	code: z.string().max(225),
	description: z.string().max(10_000_000),
	allows_file_upload: z.boolean().optional().nullable().default(true),
	upload_profile: z.boolean().optional().nullable().default(true),
	sort_order: z.number().min(Number.MIN_SAFE_INTEGER).max(Number.MAX_SAFE_INTEGER).optional().nullable().default(0),
	is_active: z.boolean().optional().nullable().default(true),
	
});

export default sectionTypeSchema;