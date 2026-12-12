import * as z from "zod";
declare const commentsSchema: z.ZodObject<{
    author_name: z.ZodString;
    author_email: z.ZodEmail;
    content: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, z.core.$strip>;
export default commentsSchema;
//# sourceMappingURL=comments.d.ts.map