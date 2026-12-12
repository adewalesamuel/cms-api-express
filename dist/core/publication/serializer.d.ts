import PublicationEntity from "./entity";
import { IPublicationSeriaizer } from "./interfaces";
export default class PublicationSerializer implements IPublicationSeriaizer {
    constructor();
    serialize(publication: PublicationEntity): Record<string, unknown>;
    serializeMany(publications: PublicationEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map