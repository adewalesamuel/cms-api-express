import * as z from "zod";
declare const menuItemSchema: z.ZodObject<{
    menu_id: z.ZodNumber;
    label: z.ZodString;
    url: z.ZodString;
    sort_order: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodNumber>>>;
    is_active: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default menuItemSchema;
//# sourceMappingURL=menu-item.d.ts.map