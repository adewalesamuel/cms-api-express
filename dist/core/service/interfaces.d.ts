import Service from "../../models/service";
import type ServiceEntity from "./entity";
export interface IServiceFactory {
    entityToModel(user: ServiceEntity): Service;
    modelToEntity(model: Service): ServiceEntity;
}
export interface IServiceValidator {
    validate(data: Record<string, unknown>, partial: boolean): ServiceEntity;
}
export interface IServiceSeriaizer {
    serialize(service: ServiceEntity): Record<string, unknown>;
    serializeMany(services: ServiceEntity[]): Record<string, unknown>[];
}
export interface IServiceRepository {
    getAll(): Promise<ServiceEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(ServiceEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<ServiceEntity | null>;
    save(service: ServiceEntity): Promise<ServiceEntity>;
    update(id: number, service: ServiceEntity): Promise<ServiceEntity>;
    delete(id: number): Promise<ServiceEntity>;
}
export interface IServiceService {
    getAll(): Promise<ServiceEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(ServiceEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<ServiceEntity>;
    save(validated: ServiceEntity): Promise<ServiceEntity>;
    update(id: number, validated: ServiceEntity): Promise<ServiceEntity>;
    delete(id: number): Promise<ServiceEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map