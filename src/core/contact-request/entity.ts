export default class ContactRequestEntity {
    constructor(
        public id: number | null,
		public last_name: string | null,
		public first_name: string | null,
		public email: string | null,
		public phone: string | null,
		public subject: string | null,
		public message: string | null,
		public status: string | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}