import * as z from "zod";
declare const faqSchema: z.ZodObject<{
    question: z.ZodString;
    answer: z.ZodString;
    category: z.ZodEnum<{
        canceled: "canceled";
        pending: "pending";
        validated: "validated";
    }>;
    sort_order: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodNumber>>>;
    is_active: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default faqSchema;
//# sourceMappingURL=faq.d.ts.map