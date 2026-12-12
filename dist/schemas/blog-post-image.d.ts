import * as z from "zod";
declare const blogPostImageSchema: z.ZodObject<{
    blog_post_id: z.ZodNumber;
    author_name: z.ZodString;
    author_email: z.ZodEmail;
    content: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    is_approved: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default blogPostImageSchema;
//# sourceMappingURL=blog-post-image.d.ts.map