import LayoutBindingEntity from "./entity";
import { ILayoutBindingRepository, ILayoutBindingService } from "./interfaces";
export default class LayoutBindingService implements ILayoutBindingService {
    private readonly repository;
    constructor(repository: ILayoutBindingRepository);
    getAll(): Promise<LayoutBindingEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(LayoutBindingEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<LayoutBindingEntity>;
    save(validated: LayoutBindingEntity): Promise<LayoutBindingEntity>;
    update(id: number, validated: LayoutBindingEntity): Promise<LayoutBindingEntity>;
    delete(id: number): Promise<LayoutBindingEntity>;
}
//# sourceMappingURL=service.d.ts.map