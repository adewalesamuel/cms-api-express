import * as z from "zod";
declare const serviceSchema: z.ZodObject<{
    name: z.ZodString;
    icon: z.ZodString;
    is_active: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default serviceSchema;
//# sourceMappingURL=service.d.ts.map