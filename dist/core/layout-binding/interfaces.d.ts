import LayoutBinding from "../../models/layout-binding";
import type LayoutBindingEntity from "./entity";
export interface ILayoutBindingFactory {
    entityToModel(user: LayoutBindingEntity): LayoutBinding;
    modelToEntity(model: LayoutBinding): LayoutBindingEntity;
}
export interface ILayoutBindingValidator {
    validate(data: Record<string, unknown>, partial: boolean): LayoutBindingEntity;
}
export interface ILayoutBindingSeriaizer {
    serialize(layoutBinding: LayoutBindingEntity): Record<string, unknown>;
    serializeMany(layoutBindings: LayoutBindingEntity[]): Record<string, unknown>[];
}
export interface ILayoutBindingRepository {
    getAll(): Promise<LayoutBindingEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(LayoutBindingEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<LayoutBindingEntity | null>;
    save(layoutBinding: LayoutBindingEntity): Promise<LayoutBindingEntity>;
    update(id: number, layoutBinding: LayoutBindingEntity): Promise<LayoutBindingEntity>;
    delete(id: number): Promise<LayoutBindingEntity>;
}
export interface ILayoutBindingService {
    getAll(): Promise<LayoutBindingEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(LayoutBindingEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<LayoutBindingEntity>;
    save(validated: LayoutBindingEntity): Promise<LayoutBindingEntity>;
    update(id: number, validated: LayoutBindingEntity): Promise<LayoutBindingEntity>;
    delete(id: number): Promise<LayoutBindingEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map