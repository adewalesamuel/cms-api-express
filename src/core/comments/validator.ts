import commentsSchema from "../../schemas/comments";
import CommentsEntity from "./entity";
import { ICommentsValidator } from "./interfaces";

export default class CommentsValidator implements ICommentsValidator {
    private readonly schema = commentsSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): CommentsEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new CommentsEntity(
            null,
            validated.author_name ?? null,
			validated.author_email ?? null,
			validated.content ?? null,
			null,
            null,
            null
        );
    }
}