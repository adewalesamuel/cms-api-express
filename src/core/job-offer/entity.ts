export default class JobOfferEntity {
    constructor(
        public id: number | null,
		public job_id: number | null,
		public title: string | null,
		public location: string | null,
		public level: string | null,
		public description: string | null,
		public employment_type: string | null,
		public salary: string | null,
		public publication_date: string | null,
		public expiration_date: string | null,
		public is_active: boolean | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}