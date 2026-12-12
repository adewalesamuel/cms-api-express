import PageEntity from "./entity";
import { IPageValidator } from "./interfaces";
export default class PageValidator implements IPageValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): PageEntity;
}
//# sourceMappingURL=validator.d.ts.map