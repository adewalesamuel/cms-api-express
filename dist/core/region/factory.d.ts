import Region from "../../models/region";
import RegionEntity from "./entity";
import { IRegionFactory } from "./interfaces";
export default class RegionFactory implements IRegionFactory {
    constructor();
    entityToModel(region: RegionEntity): Region;
    modelToEntity(model: Region): RegionEntity;
}
//# sourceMappingURL=factory.d.ts.map