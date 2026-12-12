import * as z from "zod";
declare const jobApplicationSchema: z.ZodObject<{
    last_name: z.ZodString;
    first_name: z.ZodString;
    email: z.ZodEmail;
    phone: z.ZodString;
    job_offer_id: z.ZodNumber;
    message: z.ZodString;
    cover_letter_url: z.ZodString;
    cv_url: z.ZodString;
}, z.core.$strip>;
export default jobApplicationSchema;
//# sourceMappingURL=job-application.d.ts.map