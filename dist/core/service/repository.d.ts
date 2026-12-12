import { IServiceFactory, IServiceRepository } from "./interfaces";
import ServiceEntity from "./entity";
export default class ServiceRepository implements IServiceRepository {
    private readonly factory;
    constructor(factory: IServiceFactory);
    getAll(): Promise<ServiceEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(ServiceEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<ServiceEntity | null>;
    save(service: ServiceEntity): Promise<ServiceEntity>;
    update(id: number, service: ServiceEntity): Promise<ServiceEntity>;
    delete(id: number): Promise<ServiceEntity>;
}
//# sourceMappingURL=repository.d.ts.map