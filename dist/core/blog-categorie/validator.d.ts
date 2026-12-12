import BlogCategorieEntity from "./entity";
import { IBlogCategorieValidator } from "./interfaces";
export default class BlogCategorieValidator implements IBlogCategorieValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): BlogCategorieEntity;
}
//# sourceMappingURL=validator.d.ts.map