import * as z from "zod";
declare const pageSchema: z.ZodObject<{
    title: z.ZodString;
    slug: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    meta_title: z.ZodString;
    meta_description: z.ZodString;
    is_active: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default pageSchema;
//# sourceMappingURL=page.d.ts.map