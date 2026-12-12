import { NotFoundException } from "node-http-exceptions";
import MenuEntity from "./entity";
import { IMenuRepository, IMenuService } from "./interfaces";

export default class MenuService implements IMenuService {
    
    constructor(private readonly repository: IMenuRepository) {}

    async getAll(): Promise<MenuEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(MenuEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<MenuEntity> {
        const menu = await this.repository.getById(id);
        if (!menu) {
			throw new NotFoundException(
				'menu not found'
			);
		}
        return menu;
    }
		
	async save(validated:MenuEntity): Promise<MenuEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: MenuEntity
	): Promise<MenuEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<MenuEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}