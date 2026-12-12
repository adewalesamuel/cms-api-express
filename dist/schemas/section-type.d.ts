import * as z from "zod";
declare const sectionTypeSchema: z.ZodObject<{
    label: z.ZodString;
    code: z.ZodString;
    description: z.ZodString;
    allows_file_upload: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
    upload_profile: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
    sort_order: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodNumber>>>;
    is_active: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default sectionTypeSchema;
//# sourceMappingURL=section-type.d.ts.map