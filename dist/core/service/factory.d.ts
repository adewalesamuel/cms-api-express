import Service from "../../models/service";
import ServiceEntity from "./entity";
import { IServiceFactory } from "./interfaces";
export default class ServiceFactory implements IServiceFactory {
    constructor();
    entityToModel(service: ServiceEntity): Service;
    modelToEntity(model: Service): ServiceEntity;
}
//# sourceMappingURL=factory.d.ts.map