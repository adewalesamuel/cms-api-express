import Comments from "../../models/comments";
import { ICommentsFactory, ICommentsRepository } from "./interfaces";
import CommentsEntity from "./entity";

export default class CommentsRepository implements ICommentsRepository {

    constructor(private readonly factory: ICommentsFactory) {}

    async getAll(): Promise<CommentsEntity[]> {
        const models = await Comments.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(CommentsEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await Comments.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const commentss = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [commentss, metaData];
    }
	
	async getById(id: number): Promise<CommentsEntity | null> {
        const model = await Comments.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(comments: CommentsEntity): Promise<CommentsEntity> {
        const model: Comments = this.factory.entityToModel(comments);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, comments: CommentsEntity
	): Promise<CommentsEntity> {
        const model = await Comments.findByPk(id);

        if (!model) return comments;

        model.set({
            author_name: comments.author_name ?? model.getDataValue('author_name'),
			author_email: comments.author_email ?? model.getDataValue('author_email'),
			content: comments.content ?? model.getDataValue('content'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<CommentsEntity> {
        const model = await Comments.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? Comments.build());
    }
}