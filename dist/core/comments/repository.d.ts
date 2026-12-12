import { ICommentsFactory, ICommentsRepository } from "./interfaces";
import CommentsEntity from "./entity";
export default class CommentsRepository implements ICommentsRepository {
    private readonly factory;
    constructor(factory: ICommentsFactory);
    getAll(): Promise<CommentsEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(CommentsEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<CommentsEntity | null>;
    save(comments: CommentsEntity): Promise<CommentsEntity>;
    update(id: number, comments: CommentsEntity): Promise<CommentsEntity>;
    delete(id: number): Promise<CommentsEntity>;
}
//# sourceMappingURL=repository.d.ts.map