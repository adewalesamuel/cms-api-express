import * as z from "zod";
declare const jobSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodString;
    is_active: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default jobSchema;
//# sourceMappingURL=job.d.ts.map