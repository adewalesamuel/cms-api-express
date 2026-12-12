import Agencie from "../../models/agencie";
import AgencieEntity from "./entity";
import { IAgencieFactory } from "./interfaces";
export default class AgencieFactory implements IAgencieFactory {
    constructor();
    entityToModel(agencie: AgencieEntity): Agencie;
    modelToEntity(model: Agencie): AgencieEntity;
}
//# sourceMappingURL=factory.d.ts.map