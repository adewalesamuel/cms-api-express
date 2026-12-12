import PopupEntity from "./entity";
import { IPopupRepository, IPopupService } from "./interfaces";
export default class PopupService implements IPopupService {
    private readonly repository;
    constructor(repository: IPopupRepository);
    getAll(): Promise<PopupEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(PopupEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<PopupEntity>;
    save(validated: PopupEntity): Promise<PopupEntity>;
    update(id: number, validated: PopupEntity): Promise<PopupEntity>;
    delete(id: number): Promise<PopupEntity>;
}
//# sourceMappingURL=service.d.ts.map