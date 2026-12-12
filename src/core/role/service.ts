import { NotFoundException } from "node-http-exceptions";
import RoleEntity from "./entity";
import { IRoleRepository, IRoleService } from "./interfaces";

export default class RoleService implements IRoleService {
    
    constructor(private readonly repository: IRoleRepository) {}

    async getAll(): Promise<RoleEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(RoleEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<RoleEntity> {
        const role = await this.repository.getById(id);
        if (!role) {
			throw new NotFoundException(
				'role not found'
			);
		}
        return role;
    }
		
	async save(validated:RoleEntity): Promise<RoleEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: RoleEntity
	): Promise<RoleEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<RoleEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}