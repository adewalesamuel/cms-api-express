import SectionType from "../../models/section-type";
import SectionTypeEntity from "./entity";
import { ISectionTypeFactory } from "./interfaces";
export default class SectionTypeFactory implements ISectionTypeFactory {
    constructor();
    entityToModel(sectionType: SectionTypeEntity): SectionType;
    modelToEntity(model: SectionType): SectionTypeEntity;
}
//# sourceMappingURL=factory.d.ts.map