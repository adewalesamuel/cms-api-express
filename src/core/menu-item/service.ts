import { NotFoundException } from "node-http-exceptions";
import MenuItemEntity from "./entity";
import { IMenuItemRepository, IMenuItemService } from "./interfaces";

export default class MenuItemService implements IMenuItemService {
    
    constructor(private readonly repository: IMenuItemRepository) {}

    async getAll(): Promise<MenuItemEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(MenuItemEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<MenuItemEntity> {
        const menuItem = await this.repository.getById(id);
        if (!menuItem) {
			throw new NotFoundException(
				'menuItem not found'
			);
		}
        return menuItem;
    }
		
	async save(validated:MenuItemEntity): Promise<MenuItemEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: MenuItemEntity
	): Promise<MenuItemEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<MenuItemEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}