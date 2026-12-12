import Comments from "../../models/comments";
import type CommentsEntity from "./entity";
export interface ICommentsFactory {
    entityToModel(user: CommentsEntity): Comments;
    modelToEntity(model: Comments): CommentsEntity;
}
export interface ICommentsValidator {
    validate(data: Record<string, unknown>, partial: boolean): CommentsEntity;
}
export interface ICommentsSeriaizer {
    serialize(comments: CommentsEntity): Record<string, unknown>;
    serializeMany(commentss: CommentsEntity[]): Record<string, unknown>[];
}
export interface ICommentsRepository {
    getAll(): Promise<CommentsEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(CommentsEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<CommentsEntity | null>;
    save(comments: CommentsEntity): Promise<CommentsEntity>;
    update(id: number, comments: CommentsEntity): Promise<CommentsEntity>;
    delete(id: number): Promise<CommentsEntity>;
}
export interface ICommentsService {
    getAll(): Promise<CommentsEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(CommentsEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<CommentsEntity>;
    save(validated: CommentsEntity): Promise<CommentsEntity>;
    update(id: number, validated: CommentsEntity): Promise<CommentsEntity>;
    delete(id: number): Promise<CommentsEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map