export default class JobApplicationEntity {
    constructor(
        public id: number | null,
		public last_name: string | null,
		public first_name: string | null,
		public email: string | null,
		public phone: string | null,
		public job_offer_id: number | null,
		public message: string | null,
		public cover_letter_url: string | null,
		public cv_url: string | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}