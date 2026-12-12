import Agencie from "../../models/agencie";
import AgencieEntity from "./entity";
import { IAgencieFactory } from "./interfaces";

export default class AgencieFactory implements IAgencieFactory {

    constructor(){}
    
    entityToModel(agencie: AgencieEntity): Agencie {
        return Agencie.build(
            {
                id: agencie.id,
               	name:agencie.name,
				banner:agencie.banner,
				location:agencie.location,
				phone:agencie.phone,
				has_gab:agencie.has_gab,
				region_id:agencie.region_id,
				service_ids:agencie.service_ids,
				is_active:agencie.is_active,
				createdAt: agencie.createdAt,
                updatedAt: agencie.updatedAt,
                deletedAt: agencie.deletedAt,

            }
        )
    }

    modelToEntity(model: Agencie): AgencieEntity {
        return new AgencieEntity(
            model.getDataValue('id') || null,
            model.getDataValue('name') || null,
			model.getDataValue('banner') || null,
			model.getDataValue('location') || null,
			model.getDataValue('phone') || null,
			model.getDataValue('has_gab') || null,
			model.getDataValue('region_id') || null,
			model.getDataValue('service_ids') || null,
			model.getDataValue('is_active') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}