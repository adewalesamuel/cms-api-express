import PublicationEntity from "./entity";
import { IPublicationSeriaizer } from "./interfaces";

export default class PublicationSerializer implements IPublicationSeriaizer {
    constructor(){}

    serialize(publication: PublicationEntity): Record<string, unknown> {
        return {
            id: publication.id,
			image_url: publication.image_url,
			title: publication.title,
			description: publication.description,
			is_active: publication.is_active,
			
        };
    }

    serializeMany(publications: PublicationEntity[]): Record<string, unknown>[] {
        return publications.map(this.serialize);
    }
}