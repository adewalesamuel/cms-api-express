import UserToken from "../../models/user-token";
import { IUserTokenFactory, IUserTokenRepository } from "./interfaces";
import UserTokenEntity from "./entity";

export default class UserTokenRepository implements IUserTokenRepository {

    constructor(private readonly factory: IUserTokenFactory) {}

    async getAll(): Promise<UserTokenEntity[]> {
        const models = await UserToken.findAll({include: 'User'});
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(UserTokenEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await UserToken.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
            include: 'User',
        });
        const userTokens = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [userTokens, metaData];
    }

	async getAllByUserId(userId: number): Promise<UserTokenEntity[]> {
        const models = await UserToken.findAll({
			where: { user_id: userId },
            include: 'User',
		});
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginatedByUserId(
		userId: number,
        page: number, 
        pageSize: number,
    ): Promise<(UserTokenEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await UserToken.findAndCountAll({
			where: { user_id: userId },
            offset: (page - 1) * pageSize,
            limit: pageSize,
            include: 'User',
        });
        const userTokens = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [userTokens, metaData];
    }
	
	async getById(id: number): Promise<UserTokenEntity | null> {
        const model = await UserToken.findByPk(
            id, {include: 'User'}
        );
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async getByUserId(
		id: number, userId: number
	): Promise<UserTokenEntity | null> {
        const model = await UserToken.findOne({
			where: {
				id: id,
				user_id: userId
			},
            include: 'User',
		});
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(userToken: UserTokenEntity): Promise<UserTokenEntity> {
        const model: UserToken = this.factory.entityToModel(userToken);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, userToken: UserTokenEntity
	): Promise<UserTokenEntity> {
        const model = await UserToken.findByPk(id);

        if (!model) return userToken;

        model.set({
            user_id: userToken.user_id ?? model.getDataValue('user_id'),
			jti: userToken.jti ?? model.getDataValue('jti'),
			ip: userToken.ip ?? model.getDataValue('ip'),
			user_agent: userToken.user_agent ?? model.getDataValue('user_agent'),
			expires_at: userToken.expires_at ?? model.getDataValue('expires_at'),
			revoked_at: userToken.revoked_at ?? model.getDataValue('revoked_at'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<UserTokenEntity> {
        const model = await UserToken.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? UserToken.build());
    }
}