import * as z from "zod";
declare const permissionSchema: z.ZodObject<{
    label: z.ZodString;
    is_active: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default permissionSchema;
//# sourceMappingURL=permission.d.ts.map