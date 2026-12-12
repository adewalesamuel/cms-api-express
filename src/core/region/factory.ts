import Region from "../../models/region";
import RegionEntity from "./entity";
import { IRegionFactory } from "./interfaces";

export default class RegionFactory implements IRegionFactory {

    constructor(){}
    
    entityToModel(region: RegionEntity): Region {
        return Region.build(
            {
                id: region.id,
               	name:region.name,
				is_active:region.is_active,
				createdAt: region.createdAt,
                updatedAt: region.updatedAt,
                deletedAt: region.deletedAt,

            }
        )
    }

    modelToEntity(model: Region): RegionEntity {
        return new RegionEntity(
            model.getDataValue('id') || null,
            model.getDataValue('name') || null,
			model.getDataValue('is_active') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}