import Popup from "../../models/popup";
import { IPopupFactory, IPopupRepository } from "./interfaces";
import PopupEntity from "./entity";

export default class PopupRepository implements IPopupRepository {

    constructor(private readonly factory: IPopupFactory) {}

    async getAll(): Promise<PopupEntity[]> {
        const models = await Popup.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(PopupEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await Popup.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const popups = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [popups, metaData];
    }
	
	async getById(id: number): Promise<PopupEntity | null> {
        const model = await Popup.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(popup: PopupEntity): Promise<PopupEntity> {
        const model: Popup = this.factory.entityToModel(popup);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, popup: PopupEntity
	): Promise<PopupEntity> {
        const model = await Popup.findByPk(id);

        if (!model) return popup;

        model.set({
            page_id: popup.page_id ?? model.getDataValue('page_id'),
			title: popup.title ?? model.getDataValue('title'),
			content_type: popup.content_type ?? model.getDataValue('content_type'),
			media_url: popup.media_url ?? model.getDataValue('media_url'),
			link_url: popup.link_url ?? model.getDataValue('link_url'),
			starts_at: popup.starts_at ?? model.getDataValue('starts_at'),
			ends_at: popup.ends_at ?? model.getDataValue('ends_at'),
			is_active: popup.is_active ?? model.getDataValue('is_active'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<PopupEntity> {
        const model = await Popup.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? Popup.build());
    }
}