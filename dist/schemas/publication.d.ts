import * as z from "zod";
declare const publicationSchema: z.ZodObject<{
    image_url: z.ZodString;
    title: z.ZodString;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    is_active: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default publicationSchema;
//# sourceMappingURL=publication.d.ts.map