import ServiceEntity from "./entity";
import { IServiceSeriaizer } from "./interfaces";
export default class ServiceSerializer implements IServiceSeriaizer {
    constructor();
    serialize(service: ServiceEntity): Record<string, unknown>;
    serializeMany(services: ServiceEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map