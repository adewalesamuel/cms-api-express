import Service from "../../models/service";
import ServiceEntity from "./entity";
import { IServiceFactory } from "./interfaces";

export default class ServiceFactory implements IServiceFactory {

    constructor(){}
    
    entityToModel(service: ServiceEntity): Service {
        return Service.build(
            {
                id: service.id,
               	name:service.name,
				icon:service.icon,
				is_active:service.is_active,
				createdAt: service.createdAt,
                updatedAt: service.updatedAt,
                deletedAt: service.deletedAt,

            }
        )
    }

    modelToEntity(model: Service): ServiceEntity {
        return new ServiceEntity(
            model.getDataValue('id') || null,
            model.getDataValue('name') || null,
			model.getDataValue('icon') || null,
			model.getDataValue('is_active') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}