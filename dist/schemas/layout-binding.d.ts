import * as z from "zod";
declare const layoutBindingSchema: z.ZodObject<{
    layout_type: z.ZodEnum<{
        canceled: "canceled";
        pending: "pending";
        validated: "validated";
    }>;
    page_id: z.ZodNumber;
    section_ids: z.ZodArray<z.ZodNumber>;
}, z.core.$strip>;
export default layoutBindingSchema;
//# sourceMappingURL=layout-binding.d.ts.map