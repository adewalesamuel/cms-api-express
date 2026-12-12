import * as z from "zod";

const menuItemSchema = z.object({
	menu_id: z.number().min(1).max(Number.MAX_SAFE_INTEGER),
	label: z.string().max(225),
	url: z.string().max(225),
	sort_order: z.number().min(Number.MIN_SAFE_INTEGER).max(Number.MAX_SAFE_INTEGER).optional().nullable().default(0),
	is_active: z.boolean().optional().nullable().default(true),
	
});

export default menuItemSchema;