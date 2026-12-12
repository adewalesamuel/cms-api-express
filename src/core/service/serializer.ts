import ServiceEntity from "./entity";
import { IServiceSeriaizer } from "./interfaces";

export default class ServiceSerializer implements IServiceSeriaizer {
    constructor(){}

    serialize(service: ServiceEntity): Record<string, unknown> {
        return {
            id: service.id,
			name: service.name,
			icon: service.icon,
			is_active: service.is_active,
			
        };
    }

    serializeMany(services: ServiceEntity[]): Record<string, unknown>[] {
        return services.map(this.serialize);
    }
}