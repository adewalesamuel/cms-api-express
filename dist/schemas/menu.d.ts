import * as z from "zod";
declare const menuSchema: z.ZodObject<{
    label: z.ZodString;
    slug: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    is_active: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default menuSchema;
//# sourceMappingURL=menu.d.ts.map