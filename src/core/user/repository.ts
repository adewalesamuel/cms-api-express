import User from "../../models/user";
import { IUserFactory, IUserRepository } from "./interfaces";
import UserEntity from "./entity";

export default class UserRepository implements IUserRepository {

    constructor(private readonly factory: IUserFactory) {}

    async getAll(): Promise<UserEntity[]> {
        const models = await User.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(UserEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await User.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const users = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [users, metaData];
    }
	
	async getById(id: number): Promise<UserEntity | null> {
        const model = await User.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }

    async getByEmail(email: string): Promise<UserEntity | null> {
        const model = await User.findOne({where: {email}});
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(user: UserEntity): Promise<UserEntity> {
        const model: User = this.factory.entityToModel(user);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, user: UserEntity
	): Promise<UserEntity> {
        const model = await User.findByPk(id);

        if (!model) return user;

        model.set({
            first_name: user.first_name ?? model.getDataValue('first_name'),
			last_name: user.last_name ?? model.getDataValue('last_name'),
			email: user.email ?? model.getDataValue('email'),
			email_verified_at: user.email_verified_at ?? model.getDataValue('email_verified_at'),
			password: user.password ?? model.getDataValue('password'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<UserEntity> {
        const model = await User.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? User.build());
    }
}