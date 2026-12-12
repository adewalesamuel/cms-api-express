import RegionEntity from "./entity";
import { IRegionSeriaizer } from "./interfaces";

export default class RegionSerializer implements IRegionSeriaizer {
    constructor(){}

    serialize(region: RegionEntity): Record<string, unknown> {
        return {
            id: region.id,
			name: region.name,
			is_active: region.is_active,
			
        };
    }

    serializeMany(regions: RegionEntity[]): Record<string, unknown>[] {
        return regions.map(this.serialize);
    }
}