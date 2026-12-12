import FaqEntity from "./entity";
import { IFaqSeriaizer } from "./interfaces";
export default class FaqSerializer implements IFaqSeriaizer {
    constructor();
    serialize(faq: FaqEntity): Record<string, unknown>;
    serializeMany(faqs: FaqEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map