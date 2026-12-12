"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const z = __importStar(require("zod"));
const jobOfferSchema = z.object({
    job_id: z.number().min(1).max(Number.MAX_SAFE_INTEGER),
    title: z.string().max(225),
    location: z.string().max(225).optional().nullable(),
    level: z.string().max(225).optional().nullable(),
    description: z.string().max(10_000_000),
    employment_type: z.enum(['pending', 'canceled', 'validated']),
    salary: z.string().max(225),
    publication_date: z.date().optional().nullable().default(new Date()),
    expiration_date: z.date(),
    is_active: z.boolean().optional().nullable().default(true),
});
exports.default = jobOfferSchema;
//# sourceMappingURL=job-offer.js.map