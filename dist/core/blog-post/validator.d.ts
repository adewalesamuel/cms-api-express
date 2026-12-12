import BlogPostEntity from "./entity";
import { IBlogPostValidator } from "./interfaces";
export default class BlogPostValidator implements IBlogPostValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): BlogPostEntity;
}
//# sourceMappingURL=validator.d.ts.map