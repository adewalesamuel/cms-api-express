import { NotFoundException } from "node-http-exceptions";
import CommentsEntity from "./entity";
import { ICommentsRepository, ICommentsService } from "./interfaces";

export default class CommentsService implements ICommentsService {
    
    constructor(private readonly repository: ICommentsRepository) {}

    async getAll(): Promise<CommentsEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(CommentsEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<CommentsEntity> {
        const comments = await this.repository.getById(id);
        if (!comments) {
			throw new NotFoundException(
				'comments not found'
			);
		}
        return comments;
    }
		
	async save(validated:CommentsEntity): Promise<CommentsEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: CommentsEntity
	): Promise<CommentsEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<CommentsEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}