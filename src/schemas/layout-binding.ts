import * as z from "zod";

const layoutBindingSchema = z.object({
	layout_type: z.enum(['pending', 'canceled', 'validated']),
	page_id: z.number().min(1).max(Number.MAX_SAFE_INTEGER),
	section_ids: z.array(
		z.number().min(1).max(Number.MAX_SAFE_INTEGER)
	),
	
});

export default layoutBindingSchema;