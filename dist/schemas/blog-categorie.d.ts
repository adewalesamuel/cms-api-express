import * as z from "zod";
declare const blogCategorieSchema: z.ZodObject<{
    slug: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    label: z.ZodString;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    is_active: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default blogCategorieSchema;
//# sourceMappingURL=blog-categorie.d.ts.map