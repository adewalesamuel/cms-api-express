import { IRequestAuditLogFactory, IRequestAuditLogRepository } from "./interfaces";
import RequestAuditLogEntity from "./entity";
export default class RequestAuditLogRepository implements IRequestAuditLogRepository {
    private readonly factory;
    constructor(factory: IRequestAuditLogFactory);
    getAll(): Promise<RequestAuditLogEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(RequestAuditLogEntity[] | Record<string, any>)[]>;
    getAllByUserId(userId: number): Promise<RequestAuditLogEntity[]>;
    getPaginatedByUserId(userId: number, page: number, pageSize: number): Promise<(RequestAuditLogEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<RequestAuditLogEntity | null>;
    getByUserId(id: number, userId: number): Promise<RequestAuditLogEntity | null>;
    save(requestAuditLog: RequestAuditLogEntity): Promise<RequestAuditLogEntity>;
    update(id: number, requestAuditLog: RequestAuditLogEntity): Promise<RequestAuditLogEntity>;
    delete(id: number): Promise<RequestAuditLogEntity>;
}
//# sourceMappingURL=repository.d.ts.map