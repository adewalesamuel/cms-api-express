import Faq from "../../models/faq";
import { IFaqFactory, IFaqRepository } from "./interfaces";
import FaqEntity from "./entity";

export default class FaqRepository implements IFaqRepository {

    constructor(private readonly factory: IFaqFactory) {}

    async getAll(): Promise<FaqEntity[]> {
        const models = await Faq.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(FaqEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await Faq.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const faqs = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [faqs, metaData];
    }
	
	async getById(id: number): Promise<FaqEntity | null> {
        const model = await Faq.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(faq: FaqEntity): Promise<FaqEntity> {
        const model: Faq = this.factory.entityToModel(faq);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, faq: FaqEntity
	): Promise<FaqEntity> {
        const model = await Faq.findByPk(id);

        if (!model) return faq;

        model.set({
            question: faq.question ?? model.getDataValue('question'),
			answer: faq.answer ?? model.getDataValue('answer'),
			category: faq.category ?? model.getDataValue('category'),
			sort_order: faq.sort_order ?? model.getDataValue('sort_order'),
			is_active: faq.is_active ?? model.getDataValue('is_active'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<FaqEntity> {
        const model = await Faq.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? Faq.build());
    }
}