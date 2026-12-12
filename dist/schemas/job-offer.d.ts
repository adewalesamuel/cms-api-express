import * as z from "zod";
declare const jobOfferSchema: z.ZodObject<{
    job_id: z.ZodNumber;
    title: z.ZodString;
    location: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    level: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    description: z.ZodString;
    employment_type: z.ZodEnum<{
        canceled: "canceled";
        pending: "pending";
        validated: "validated";
    }>;
    salary: z.ZodString;
    publication_date: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodDate>>>;
    expiration_date: z.ZodDate;
    is_active: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default jobOfferSchema;
//# sourceMappingURL=job-offer.d.ts.map