import RequestAuditLog from "../../models/request-audit-log"
import type RequestAuditLogEntity from "./entity"

export interface IRequestAuditLogFactory {
    entityToModel(user: RequestAuditLogEntity): RequestAuditLog
    modelToEntity(model: RequestAuditLog): RequestAuditLogEntity
}

export interface IRequestAuditLogValidator {
    validate(
        data: Record<string,unknown>, partial: boolean
    ): RequestAuditLogEntity
}

export interface IRequestAuditLogSeriaizer {
    serialize(requestAuditLog: RequestAuditLogEntity): Record<string,unknown>
    serializeMany(requestAuditLogs: RequestAuditLogEntity[]): Record<string,unknown>[]
}
	
export interface IRequestAuditLogRepository {
    getAll(): Promise<RequestAuditLogEntity[]>

    getPaginated(
        page: number, pageSize: number
    ): Promise<(RequestAuditLogEntity[] | Record<string, any>)[]>
	 
	getAllByUserId(userId: number): Promise<RequestAuditLogEntity[]>

	getPaginatedByUserId(
		userId: number,
        page: number, 
        pageSize: number
    ): Promise<(RequestAuditLogEntity[] | Record<string, any>)[]>
	 
	getById(id: number): Promise<RequestAuditLogEntity | null>
	
	getByUserId(
		id: number, userId: number
	): Promise<RequestAuditLogEntity | null>
	
	save(requestAuditLog: RequestAuditLogEntity): Promise<RequestAuditLogEntity>

	update(id: number, requestAuditLog: RequestAuditLogEntity): Promise<RequestAuditLogEntity>

    delete(id: number): Promise<RequestAuditLogEntity>
}


export interface IRequestAuditLogService {
    getAll(): Promise<RequestAuditLogEntity[]>

    getPaginated(
        page: number, pageSize: number
    ): Promise<(RequestAuditLogEntity[] | Record<string, any>)[]>
		
	getAllByUserId(userId: number): Promise<RequestAuditLogEntity[]>

    getPaginatedByUserId(
		userId: number,
        page: number, 
        pageSize: number
    ): Promise<(RequestAuditLogEntity[] | Record<string, any>)[]>
	
	findById(id: number): Promise<RequestAuditLogEntity>
	
	findByUserId(
		id: number, userId: number
	): Promise<RequestAuditLogEntity>

	save(validated: RequestAuditLogEntity): Promise<RequestAuditLogEntity>
	
	saveByUserId(
		validated: RequestAuditLogEntity, userId: number
	): Promise<RequestAuditLogEntity>

	update(id: number, validated: RequestAuditLogEntity): Promise<RequestAuditLogEntity>
	 
	updateByUserId(
		id: number, 
		validated: RequestAuditLogEntity, 
		userId: number
	): Promise<RequestAuditLogEntity>

	delete(id: number): Promise<RequestAuditLogEntity>
	
	deleteByUserId(id: number, userId: number): Promise<RequestAuditLogEntity>
}