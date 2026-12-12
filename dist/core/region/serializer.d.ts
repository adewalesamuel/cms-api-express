import RegionEntity from "./entity";
import { IRegionSeriaizer } from "./interfaces";
export default class RegionSerializer implements IRegionSeriaizer {
    constructor();
    serialize(region: RegionEntity): Record<string, unknown>;
    serializeMany(regions: RegionEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map