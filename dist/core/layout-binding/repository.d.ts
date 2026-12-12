import { ILayoutBindingFactory, ILayoutBindingRepository } from "./interfaces";
import LayoutBindingEntity from "./entity";
export default class LayoutBindingRepository implements ILayoutBindingRepository {
    private readonly factory;
    constructor(factory: ILayoutBindingFactory);
    getAll(): Promise<LayoutBindingEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(LayoutBindingEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<LayoutBindingEntity | null>;
    save(layoutBinding: LayoutBindingEntity): Promise<LayoutBindingEntity>;
    update(id: number, layoutBinding: LayoutBindingEntity): Promise<LayoutBindingEntity>;
    delete(id: number): Promise<LayoutBindingEntity>;
}
//# sourceMappingURL=repository.d.ts.map