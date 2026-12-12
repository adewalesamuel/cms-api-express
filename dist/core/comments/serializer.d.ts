import CommentsEntity from "./entity";
import { ICommentsSeriaizer } from "./interfaces";
export default class CommentsSerializer implements ICommentsSeriaizer {
    constructor();
    serialize(comments: CommentsEntity): Record<string, unknown>;
    serializeMany(commentss: CommentsEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map