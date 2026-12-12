import FaqEntity from "./entity";
import { IFaqRepository, IFaqService } from "./interfaces";
export default class FaqService implements IFaqService {
    private readonly repository;
    constructor(repository: IFaqRepository);
    getAll(): Promise<FaqEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(FaqEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<FaqEntity>;
    save(validated: FaqEntity): Promise<FaqEntity>;
    update(id: number, validated: FaqEntity): Promise<FaqEntity>;
    delete(id: number): Promise<FaqEntity>;
}
//# sourceMappingURL=service.d.ts.map