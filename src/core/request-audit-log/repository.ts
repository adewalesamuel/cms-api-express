import RequestAuditLog from "../../models/request-audit-log";
import { IRequestAuditLogFactory, IRequestAuditLogRepository } from "./interfaces";
import RequestAuditLogEntity from "./entity";

export default class RequestAuditLogRepository implements IRequestAuditLogRepository {

    constructor(private readonly factory: IRequestAuditLogFactory) {}

    async getAll(): Promise<RequestAuditLogEntity[]> {
        const models = await RequestAuditLog.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(RequestAuditLogEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await RequestAuditLog.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const requestAuditLogs = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [requestAuditLogs, metaData];
    }

	async getAllByUserId(userId: number): Promise<RequestAuditLogEntity[]> {
        const models = await RequestAuditLog.findAll({
			where: { user_id: userId }
		});
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginatedByUserId(
		userId: number,
        page: number, 
        pageSize: number,
    ): Promise<(RequestAuditLogEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await RequestAuditLog.findAndCountAll({
			where: { user_id: userId },
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const requestAuditLogs = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [requestAuditLogs, metaData];
    }
	
	async getById(id: number): Promise<RequestAuditLogEntity | null> {
        const model = await RequestAuditLog.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async getByUserId(
		id: number, userId: number
	): Promise<RequestAuditLogEntity | null> {
        const model = await RequestAuditLog.findOne({
			where: {
				id: id,
				user_id: userId
			}
		});
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(requestAuditLog: RequestAuditLogEntity): Promise<RequestAuditLogEntity> {
        const model: RequestAuditLog = this.factory.entityToModel(requestAuditLog);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, requestAuditLog: RequestAuditLogEntity
	): Promise<RequestAuditLogEntity> {
        const model = await RequestAuditLog.findByPk(id);

        if (!model) return requestAuditLog;

        model.set({
            user_id: requestAuditLog.user_id ?? model.getDataValue('user_id'),
			action: requestAuditLog.action ?? model.getDataValue('action'),
			payload: requestAuditLog.payload ?? model.getDataValue('payload'),
			http_method: requestAuditLog.http_method ?? model.getDataValue('http_method'),
			path: requestAuditLog.path ?? model.getDataValue('path'),
			status_code: requestAuditLog.status_code ?? model.getDataValue('status_code'),
			duration_ms: requestAuditLog.duration_ms ?? model.getDataValue('duration_ms'),
			ip: requestAuditLog.ip ?? model.getDataValue('ip'),
			user_agent: requestAuditLog.user_agent ?? model.getDataValue('user_agent'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<RequestAuditLogEntity> {
        const model = await RequestAuditLog.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? RequestAuditLog.build());
    }
}