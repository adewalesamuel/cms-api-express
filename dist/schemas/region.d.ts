import * as z from "zod";
declare const regionSchema: z.ZodObject<{
    name: z.ZodString;
    is_active: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default regionSchema;
//# sourceMappingURL=region.d.ts.map