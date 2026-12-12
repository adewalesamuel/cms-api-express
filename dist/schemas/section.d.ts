import * as z from "zod";
declare const sectionSchema: z.ZodObject<{
    page_id: z.ZodNumber;
    section_type: z.ZodString;
    component: z.ZodString;
    title: z.ZodString;
    href: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    content: z.ZodNullable<z.ZodOptional<z.ZodObject<{}, z.core.$strip>>>;
    sort_order: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodNumber>>>;
    is_active: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default sectionSchema;
//# sourceMappingURL=section.d.ts.map