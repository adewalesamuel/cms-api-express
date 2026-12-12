import Faq from "../../models/faq";
import FaqEntity from "./entity";
import { IFaqFactory } from "./interfaces";

export default class FaqFactory implements IFaqFactory {

    constructor(){}
    
    entityToModel(faq: FaqEntity): Faq {
        return Faq.build(
            {
                id: faq.id,
               	question:faq.question,
				answer:faq.answer,
				category:faq.category,
				sort_order:faq.sort_order,
				is_active:faq.is_active,
				createdAt: faq.createdAt,
                updatedAt: faq.updatedAt,
                deletedAt: faq.deletedAt,

            }
        )
    }

    modelToEntity(model: Faq): FaqEntity {
        return new FaqEntity(
            model.getDataValue('id') || null,
            model.getDataValue('question') || null,
			model.getDataValue('answer') || null,
			model.getDataValue('category') || null,
			model.getDataValue('sort_order') || null,
			model.getDataValue('is_active') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}