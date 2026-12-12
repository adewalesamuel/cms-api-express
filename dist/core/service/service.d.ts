import ServiceEntity from "./entity";
import { IServiceRepository, IServiceService } from "./interfaces";
export default class ServiceService implements IServiceService {
    private readonly repository;
    constructor(repository: IServiceRepository);
    getAll(): Promise<ServiceEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(ServiceEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<ServiceEntity>;
    save(validated: ServiceEntity): Promise<ServiceEntity>;
    update(id: number, validated: ServiceEntity): Promise<ServiceEntity>;
    delete(id: number): Promise<ServiceEntity>;
}
//# sourceMappingURL=service.d.ts.map