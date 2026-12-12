import { NotFoundException } from "node-http-exceptions";
import LayoutBindingEntity from "./entity";
import { ILayoutBindingRepository, ILayoutBindingService } from "./interfaces";

export default class LayoutBindingService implements ILayoutBindingService {
    
    constructor(private readonly repository: ILayoutBindingRepository) {}

    async getAll(): Promise<LayoutBindingEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(LayoutBindingEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<LayoutBindingEntity> {
        const layoutBinding = await this.repository.getById(id);
        if (!layoutBinding) {
			throw new NotFoundException(
				'layoutBinding not found'
			);
		}
        return layoutBinding;
    }
		
	async save(validated:LayoutBindingEntity): Promise<LayoutBindingEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: LayoutBindingEntity
	): Promise<LayoutBindingEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<LayoutBindingEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}