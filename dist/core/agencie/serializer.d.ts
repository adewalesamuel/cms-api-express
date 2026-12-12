import AgencieEntity from "./entity";
import { IAgencieSeriaizer } from "./interfaces";
export default class AgencieSerializer implements IAgencieSeriaizer {
    constructor();
    serialize(agencie: AgencieEntity): Record<string, unknown>;
    serializeMany(agencies: AgencieEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map