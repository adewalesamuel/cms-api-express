import RequestAuditLog from "../../models/request-audit-log";
import RequestAuditLogEntity from "./entity";
import { IRequestAuditLogFactory } from "./interfaces";

export default class RequestAuditLogFactory implements IRequestAuditLogFactory {

    constructor(){}
    
    entityToModel(requestAuditLog: RequestAuditLogEntity): RequestAuditLog {
        return RequestAuditLog.build(
            {
                id: requestAuditLog.id,
               	user_id:requestAuditLog.user_id,
				action:requestAuditLog.action,
				payload:requestAuditLog.payload,
				http_method:requestAuditLog.http_method,
				path:requestAuditLog.path,
				status_code:requestAuditLog.status_code,
				duration_ms:requestAuditLog.duration_ms,
				ip:requestAuditLog.ip,
				user_agent:requestAuditLog.user_agent,
				createdAt: requestAuditLog.createdAt,
                updatedAt: requestAuditLog.updatedAt,
                deletedAt: requestAuditLog.deletedAt,

            }
        )
    }

    modelToEntity(model: RequestAuditLog): RequestAuditLogEntity {
        return new RequestAuditLogEntity(
            model.getDataValue('id') || null,
            model.getDataValue('user_id') || null,
			model.getDataValue('action') || null,
			model.getDataValue('payload') || null,
			model.getDataValue('http_method') || null,
			model.getDataValue('path') || null,
			model.getDataValue('status_code') || null,
			model.getDataValue('duration_ms') || null,
			model.getDataValue('ip') || null,
			model.getDataValue('user_agent') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}