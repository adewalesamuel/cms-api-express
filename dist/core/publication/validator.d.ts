import PublicationEntity from "./entity";
import { IPublicationValidator } from "./interfaces";
export default class PublicationValidator implements IPublicationValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): PublicationEntity;
}
//# sourceMappingURL=validator.d.ts.map