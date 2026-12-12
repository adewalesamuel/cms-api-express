import AgencieEntity from "./entity";
import { IAgencieRepository, IAgencieService } from "./interfaces";
export default class AgencieService implements IAgencieService {
    private readonly repository;
    constructor(repository: IAgencieRepository);
    getAll(): Promise<AgencieEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(AgencieEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<AgencieEntity>;
    save(validated: AgencieEntity): Promise<AgencieEntity>;
    update(id: number, validated: AgencieEntity): Promise<AgencieEntity>;
    delete(id: number): Promise<AgencieEntity>;
}
//# sourceMappingURL=service.d.ts.map