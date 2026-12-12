import Service from "../../models/service";
import { IServiceFactory, IServiceRepository } from "./interfaces";
import ServiceEntity from "./entity";

export default class ServiceRepository implements IServiceRepository {

    constructor(private readonly factory: IServiceFactory) {}

    async getAll(): Promise<ServiceEntity[]> {
        const models = await Service.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(ServiceEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await Service.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const services = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [services, metaData];
    }
	
	async getById(id: number): Promise<ServiceEntity | null> {
        const model = await Service.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(service: ServiceEntity): Promise<ServiceEntity> {
        const model: Service = this.factory.entityToModel(service);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, service: ServiceEntity
	): Promise<ServiceEntity> {
        const model = await Service.findByPk(id);

        if (!model) return service;

        model.set({
            name: service.name ?? model.getDataValue('name'),
			icon: service.icon ?? model.getDataValue('icon'),
			is_active: service.is_active ?? model.getDataValue('is_active'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<ServiceEntity> {
        const model = await Service.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? Service.build());
    }
}