import * as z from "zod";
declare const mediaSchema: z.ZodObject<{
    kind: z.ZodEnum<{
        canceled: "canceled";
        pending: "pending";
        validated: "validated";
    }>;
    original_name: z.ZodString;
    mime_type: z.ZodEnum<{
        canceled: "canceled";
        pending: "pending";
        validated: "validated";
    }>;
    size_in_bytes: z.ZodNumber;
    url: z.ZodString;
}, z.core.$strip>;
export default mediaSchema;
//# sourceMappingURL=media.d.ts.map