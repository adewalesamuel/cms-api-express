import Publication from "../../models/publication";
import PublicationEntity from "./entity";
import { IPublicationFactory } from "./interfaces";
export default class PublicationFactory implements IPublicationFactory {
    constructor();
    entityToModel(publication: PublicationEntity): Publication;
    modelToEntity(model: Publication): PublicationEntity;
}
//# sourceMappingURL=factory.d.ts.map