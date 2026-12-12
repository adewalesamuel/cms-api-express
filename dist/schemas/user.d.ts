import * as z from "zod";
declare const userSchema: z.ZodObject<{
    first_name: z.ZodString;
    last_name: z.ZodString;
    email: z.ZodEmail;
    email_verified_at: z.ZodNullable<z.ZodOptional<z.ZodDate>>;
    password: z.ZodString;
}, z.core.$strip>;
export default userSchema;
//# sourceMappingURL=user.d.ts.map