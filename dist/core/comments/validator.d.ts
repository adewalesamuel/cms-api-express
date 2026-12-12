import CommentsEntity from "./entity";
import { ICommentsValidator } from "./interfaces";
export default class CommentsValidator implements ICommentsValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): CommentsEntity;
}
//# sourceMappingURL=validator.d.ts.map