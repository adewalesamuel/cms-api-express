import Comments from "../../models/comments";
import CommentsEntity from "./entity";
import { ICommentsFactory } from "./interfaces";

export default class CommentsFactory implements ICommentsFactory {

    constructor(){}
    
    entityToModel(comments: CommentsEntity): Comments {
        return Comments.build(
            {
                id: comments.id,
               	author_name:comments.author_name,
				author_email:comments.author_email,
				content:comments.content,
				createdAt: comments.createdAt,
                updatedAt: comments.updatedAt,
                deletedAt: comments.deletedAt,

            }
        )
    }

    modelToEntity(model: Comments): CommentsEntity {
        return new CommentsEntity(
            model.getDataValue('id') || null,
            model.getDataValue('author_name') || null,
			model.getDataValue('author_email') || null,
			model.getDataValue('content') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}