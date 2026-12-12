import * as z from "zod";
declare const contactRequestSchema: z.ZodObject<{
    last_name: z.ZodString;
    first_name: z.ZodString;
    email: z.ZodEmail;
    phone: z.ZodString;
    subject: z.ZodString;
    message: z.ZodString;
    status: z.ZodEnum<{
        canceled: "canceled";
        pending: "pending";
        validated: "validated";
    }>;
}, z.core.$strip>;
export default contactRequestSchema;
//# sourceMappingURL=contact-request.d.ts.map