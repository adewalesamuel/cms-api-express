import { NotFoundException } from "node-http-exceptions";
import ContactRequestEntity from "./entity";
import { IContactRequestRepository, IContactRequestService } from "./interfaces";

export default class ContactRequestService implements IContactRequestService {
    
    constructor(private readonly repository: IContactRequestRepository) {}

    async getAll(): Promise<ContactRequestEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(ContactRequestEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<ContactRequestEntity> {
        const contactRequest = await this.repository.getById(id);
        if (!contactRequest) {
			throw new NotFoundException(
				'contactRequest not found'
			);
		}
        return contactRequest;
    }
		
	async save(validated:ContactRequestEntity): Promise<ContactRequestEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: ContactRequestEntity
	): Promise<ContactRequestEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<ContactRequestEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}