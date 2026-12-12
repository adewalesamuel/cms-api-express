import * as z from "zod";
declare const roleSchema: z.ZodObject<{
    label: z.ZodString;
    permission_ids: z.ZodArray<z.ZodNumber>;
    is_active: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default roleSchema;
//# sourceMappingURL=role.d.ts.map