import { IFaqFactory, IFaqRepository } from "./interfaces";
import FaqEntity from "./entity";
export default class FaqRepository implements IFaqRepository {
    private readonly factory;
    constructor(factory: IFaqFactory);
    getAll(): Promise<FaqEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(FaqEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<FaqEntity | null>;
    save(faq: FaqEntity): Promise<FaqEntity>;
    update(id: number, faq: FaqEntity): Promise<FaqEntity>;
    delete(id: number): Promise<FaqEntity>;
}
//# sourceMappingURL=repository.d.ts.map