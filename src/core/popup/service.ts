import { NotFoundException } from "node-http-exceptions";
import PopupEntity from "./entity";
import { IPopupRepository, IPopupService } from "./interfaces";

export default class PopupService implements IPopupService {
    
    constructor(private readonly repository: IPopupRepository) {}

    async getAll(): Promise<PopupEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(PopupEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<PopupEntity> {
        const popup = await this.repository.getById(id);
        if (!popup) {
			throw new NotFoundException(
				'popup not found'
			);
		}
        return popup;
    }
		
	async save(validated:PopupEntity): Promise<PopupEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: PopupEntity
	): Promise<PopupEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<PopupEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}