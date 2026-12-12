import * as z from "zod";

const permissionSchema = z.object({
	label: z.string().max(225),
	is_active: z.boolean().optional().nullable().default(true),
	
});

export default permissionSchema;