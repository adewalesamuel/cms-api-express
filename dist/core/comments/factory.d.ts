import Comments from "../../models/comments";
import CommentsEntity from "./entity";
import { ICommentsFactory } from "./interfaces";
export default class CommentsFactory implements ICommentsFactory {
    constructor();
    entityToModel(comments: CommentsEntity): Comments;
    modelToEntity(model: Comments): CommentsEntity;
}
//# sourceMappingURL=factory.d.ts.map