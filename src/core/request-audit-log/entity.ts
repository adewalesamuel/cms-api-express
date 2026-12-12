export default class RequestAuditLogEntity {
    constructor(
        public id: number | null,
		public user_id: number | null,
		public action: string | null,
		public payload: Record<string,unknown> | unknown[] | null,
		public http_method: string | null,
		public path: string | null,
		public status_code: number | null,
		public duration_ms: number | null,
		public ip: string | null,
		public user_agent: string | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}