import * as z from "zod";
declare const userTokenSchema: z.ZodObject<{
    user_id: z.ZodNumber;
    jti: z.ZodString;
    ip: z.ZodString;
    user_agent: z.ZodString;
    expires_at: z.ZodDate;
    revoked_at: z.ZodDate;
}, z.core.$strip>;
export default userTokenSchema;
//# sourceMappingURL=user-token.d.ts.map