import ContactRequest from "../../models/contact-request";
import { IContactRequestFactory, IContactRequestRepository } from "./interfaces";
import ContactRequestEntity from "./entity";

export default class ContactRequestRepository implements IContactRequestRepository {

    constructor(private readonly factory: IContactRequestFactory) {}

    async getAll(): Promise<ContactRequestEntity[]> {
        const models = await ContactRequest.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(ContactRequestEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await ContactRequest.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const contactRequests = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [contactRequests, metaData];
    }
	
	async getById(id: number): Promise<ContactRequestEntity | null> {
        const model = await ContactRequest.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(contactRequest: ContactRequestEntity): Promise<ContactRequestEntity> {
        const model: ContactRequest = this.factory.entityToModel(contactRequest);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, contactRequest: ContactRequestEntity
	): Promise<ContactRequestEntity> {
        const model = await ContactRequest.findByPk(id);

        if (!model) return contactRequest;

        model.set({
            last_name: contactRequest.last_name ?? model.getDataValue('last_name'),
			first_name: contactRequest.first_name ?? model.getDataValue('first_name'),
			email: contactRequest.email ?? model.getDataValue('email'),
			phone: contactRequest.phone ?? model.getDataValue('phone'),
			subject: contactRequest.subject ?? model.getDataValue('subject'),
			message: contactRequest.message ?? model.getDataValue('message'),
			status: contactRequest.status ?? model.getDataValue('status'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<ContactRequestEntity> {
        const model = await ContactRequest.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? ContactRequest.build());
    }
}