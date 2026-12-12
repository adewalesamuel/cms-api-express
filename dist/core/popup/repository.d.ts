import { IPopupFactory, IPopupRepository } from "./interfaces";
import PopupEntity from "./entity";
export default class PopupRepository implements IPopupRepository {
    private readonly factory;
    constructor(factory: IPopupFactory);
    getAll(): Promise<PopupEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(PopupEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<PopupEntity | null>;
    save(popup: PopupEntity): Promise<PopupEntity>;
    update(id: number, popup: PopupEntity): Promise<PopupEntity>;
    delete(id: number): Promise<PopupEntity>;
}
//# sourceMappingURL=repository.d.ts.map