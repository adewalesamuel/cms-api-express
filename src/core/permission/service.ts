import { NotFoundException } from "node-http-exceptions";
import PermissionEntity from "./entity";
import { IPermissionRepository, IPermissionService } from "./interfaces";

export default class PermissionService implements IPermissionService {
    
    constructor(private readonly repository: IPermissionRepository) {}

    async getAll(): Promise<PermissionEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(PermissionEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<PermissionEntity> {
        const permission = await this.repository.getById(id);
        if (!permission) {
			throw new NotFoundException(
				'permission not found'
			);
		}
        return permission;
    }
		
	async save(validated:PermissionEntity): Promise<PermissionEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: PermissionEntity
	): Promise<PermissionEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<PermissionEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}