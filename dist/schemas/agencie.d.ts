import * as z from "zod";
declare const agencieSchema: z.ZodObject<{
    name: z.ZodString;
    banner: z.ZodString;
    location: z.ZodString;
    phone: z.ZodString;
    has_gab: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
    region_id: z.ZodNumber;
    service_ids: z.ZodObject<{}, z.core.$strip>;
    is_active: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default agencieSchema;
//# sourceMappingURL=agencie.d.ts.map