import * as z from "zod";
declare const productSchema: z.ZodObject<{
    banner: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    title: z.ZodString;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    is_active: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default productSchema;
//# sourceMappingURL=product.d.ts.map