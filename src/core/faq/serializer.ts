import FaqEntity from "./entity";
import { IFaqSeriaizer } from "./interfaces";

export default class FaqSerializer implements IFaqSeriaizer {
    constructor(){}

    serialize(faq: FaqEntity): Record<string, unknown> {
        return {
            id: faq.id,
			question: faq.question,
			answer: faq.answer,
			category: faq.category,
			sort_order: faq.sort_order,
			is_active: faq.is_active,
			
        };
    }

    serializeMany(faqs: FaqEntity[]): Record<string, unknown>[] {
        return faqs.map(this.serialize);
    }
}