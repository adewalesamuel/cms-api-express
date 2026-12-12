import AgencieEntity from "./entity";
import { IAgencieSeriaizer } from "./interfaces";

export default class AgencieSerializer implements IAgencieSeriaizer {
    constructor(){}

    serialize(agencie: AgencieEntity): Record<string, unknown> {
        return {
            id: agencie.id,
			name: agencie.name,
			banner: agencie.banner,
			location: agencie.location,
			phone: agencie.phone,
			has_gab: agencie.has_gab,
			region_id: agencie.region_id,
			service_ids: agencie.service_ids,
			is_active: agencie.is_active,
			
        };
    }

    serializeMany(agencies: AgencieEntity[]): Record<string, unknown>[] {
        return agencies.map(this.serialize);
    }
}