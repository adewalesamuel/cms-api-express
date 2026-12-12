import CommentsEntity from "./entity";
import { ICommentsRepository, ICommentsService } from "./interfaces";
export default class CommentsService implements ICommentsService {
    private readonly repository;
    constructor(repository: ICommentsRepository);
    getAll(): Promise<CommentsEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(CommentsEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<CommentsEntity>;
    save(validated: CommentsEntity): Promise<CommentsEntity>;
    update(id: number, validated: CommentsEntity): Promise<CommentsEntity>;
    delete(id: number): Promise<CommentsEntity>;
}
//# sourceMappingURL=service.d.ts.map