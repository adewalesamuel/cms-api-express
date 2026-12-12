import RequestAuditLogEntity from "./entity";
import { IRequestAuditLogRepository, IRequestAuditLogService } from "./interfaces";
export default class RequestAuditLogService implements IRequestAuditLogService {
    private readonly repository;
    constructor(repository: IRequestAuditLogRepository);
    getAll(): Promise<RequestAuditLogEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(RequestAuditLogEntity[] | Record<string, any>)[]>;
    getAllByUserId(userId: number): Promise<RequestAuditLogEntity[]>;
    getPaginatedByUserId(userId: number, page: number, pageSize: number): Promise<(RequestAuditLogEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<RequestAuditLogEntity>;
    findByUserId(id: number, userId: number): Promise<RequestAuditLogEntity>;
    save(validated: RequestAuditLogEntity): Promise<RequestAuditLogEntity>;
    saveByUserId(validated: RequestAuditLogEntity, userId: number): Promise<RequestAuditLogEntity>;
    update(id: number, validated: RequestAuditLogEntity): Promise<RequestAuditLogEntity>;
    updateByUserId(id: number, validated: RequestAuditLogEntity, userId: number): Promise<RequestAuditLogEntity>;
    delete(id: number): Promise<RequestAuditLogEntity>;
    deleteByUserId(id: number, userId: number): Promise<RequestAuditLogEntity>;
}
//# sourceMappingURL=service.d.ts.map