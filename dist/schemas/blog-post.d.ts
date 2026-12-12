import * as z from "zod";
declare const blogPostSchema: z.ZodObject<{
    user_id: z.ZodNumber;
    title: z.ZodString;
    slug: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    excerpt: z.ZodString;
    content: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    published_at: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodDate>>>;
    is_active: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default blogPostSchema;
//# sourceMappingURL=blog-post.d.ts.map