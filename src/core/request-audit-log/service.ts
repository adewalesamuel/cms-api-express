import { NotFoundException } from "node-http-exceptions";
import RequestAuditLogEntity from "./entity";
import { IRequestAuditLogRepository, IRequestAuditLogService } from "./interfaces";

export default class RequestAuditLogService implements IRequestAuditLogService {
    
    constructor(private readonly repository: IRequestAuditLogRepository) {}

    async getAll(): Promise<RequestAuditLogEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(RequestAuditLogEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
	

	async getAllByUserId(userId: number): Promise<RequestAuditLogEntity[]> {
        return await this.repository.getAllByUserId(userId);
    }

    async getPaginatedByUserId(
		userId: number,
        page: number, 
		pageSize: number
    ): Promise<(RequestAuditLogEntity[] | Record<string, any>)[]> {
        return (
			await this.repository.getPaginatedByUserId(
				userId, page, pageSize
			)
		);
    }
		
	async findById(id: number): Promise<RequestAuditLogEntity> {
        const requestAuditLog = await this.repository.getById(id);
        if (!requestAuditLog) {
			throw new NotFoundException(
				'requestAuditLog not found'
			);
		}
        return requestAuditLog;
    }
	
	async findByUserId(
		id: number, userId: number
	): Promise<RequestAuditLogEntity> {
        const requestAuditLog = await this.repository.getByUserId(
			id, userId
		);
        if (!requestAuditLog) {
			throw new NotFoundException(
				'requestAuditLog not found'
			);
		}
        return requestAuditLog;
    }
		
	async save(validated:RequestAuditLogEntity): Promise<RequestAuditLogEntity> {
        return await this.repository.save(validated);
    }
		
	async saveByUserId(
		validated:RequestAuditLogEntity, userId: number
	): Promise<RequestAuditLogEntity> {
		validated.user_id = userId;
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: RequestAuditLogEntity
	): Promise<RequestAuditLogEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	
	async updateByUserId(
		id: number, 
		validated: RequestAuditLogEntity, 
		userId: number
	): Promise<RequestAuditLogEntity> {
        await this.findByUserId(id, userId);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<RequestAuditLogEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
		
	async deleteByUserId(
		id: number, userId: number
	): Promise<RequestAuditLogEntity> {
        await this.findByUserId(id, userId);
        return await this.repository.delete(id);
    }
}