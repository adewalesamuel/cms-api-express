import Permission from "../../models/permission";
import { IPermissionFactory, IPermissionRepository } from "./interfaces";
import PermissionEntity from "./entity";

export default class PermissionRepository implements IPermissionRepository {

    constructor(private readonly factory: IPermissionFactory) {}

    async getAll(): Promise<PermissionEntity[]> {
        const models = await Permission.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(PermissionEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await Permission.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const permissions = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [permissions, metaData];
    }
	
	async getById(id: number): Promise<PermissionEntity | null> {
        const model = await Permission.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(permission: PermissionEntity): Promise<PermissionEntity> {
        const model: Permission = this.factory.entityToModel(permission);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, permission: PermissionEntity
	): Promise<PermissionEntity> {
        const model = await Permission.findByPk(id);

        if (!model) return permission;

        model.set({
            label: permission.label ?? model.getDataValue('label'),
			is_active: permission.is_active ?? model.getDataValue('is_active'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<PermissionEntity> {
        const model = await Permission.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? Permission.build());
    }
}