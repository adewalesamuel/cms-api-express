import SectionTypeEntity from "./entity";
import { ISectionTypeSeriaizer } from "./interfaces";
export default class SectionTypeSerializer implements ISectionTypeSeriaizer {
    constructor();
    serialize(sectionType: SectionTypeEntity): Record<string, unknown>;
    serializeMany(sectionTypes: SectionTypeEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map