import Role from "../../models/role";
import { IRoleFactory, IRoleRepository } from "./interfaces";
import RoleEntity from "./entity";

export default class RoleRepository implements IRoleRepository {

    constructor(private readonly factory: IRoleFactory) {}

    async getAll(): Promise<RoleEntity[]> {
        const models = await Role.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(RoleEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await Role.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const roles = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [roles, metaData];
    }
	
	async getById(id: number): Promise<RoleEntity | null> {
        const model = await Role.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(role: RoleEntity): Promise<RoleEntity> {
        const model: Role = this.factory.entityToModel(role);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, role: RoleEntity
	): Promise<RoleEntity> {
        const model = await Role.findByPk(id);

        if (!model) return role;

        model.set({
            label: role.label ?? model.getDataValue('label'),
			permission_ids: role.permission_ids ?? model.getDataValue('permission_ids'),
			is_active: role.is_active ?? model.getDataValue('is_active'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<RoleEntity> {
        const model = await Role.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? Role.build());
    }
}