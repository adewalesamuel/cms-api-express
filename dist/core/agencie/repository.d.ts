import { IAgencieFactory, IAgencieRepository } from "./interfaces";
import AgencieEntity from "./entity";
export default class AgencieRepository implements IAgencieRepository {
    private readonly factory;
    constructor(factory: IAgencieFactory);
    getAll(): Promise<AgencieEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(AgencieEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<AgencieEntity | null>;
    save(agencie: AgencieEntity): Promise<AgencieEntity>;
    update(id: number, agencie: AgencieEntity): Promise<AgencieEntity>;
    delete(id: number): Promise<AgencieEntity>;
}
//# sourceMappingURL=repository.d.ts.map