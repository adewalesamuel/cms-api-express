import * as z from "zod";
declare const popupSchema: z.ZodObject<{
    page_id: z.ZodNumber;
    title: z.ZodString;
    content_type: z.ZodEnum<{
        canceled: "canceled";
        pending: "pending";
        validated: "validated";
    }>;
    media_url: z.ZodString;
    link_url: z.ZodString;
    starts_at: z.ZodDate;
    ends_at: z.ZodDate;
    is_active: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodBoolean>>>;
}, z.core.$strip>;
export default popupSchema;
//# sourceMappingURL=popup.d.ts.map