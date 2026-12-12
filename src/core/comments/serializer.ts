import CommentsEntity from "./entity";
import { ICommentsSeriaizer } from "./interfaces";

export default class CommentsSerializer implements ICommentsSeriaizer {
    constructor(){}

    serialize(comments: CommentsEntity): Record<string, unknown> {
        return {
            id: comments.id,
			author_name: comments.author_name,
			author_email: comments.author_email,
			content: comments.content,
			
        };
    }

    serializeMany(commentss: CommentsEntity[]): Record<string, unknown>[] {
        return commentss.map(this.serialize);
    }
}