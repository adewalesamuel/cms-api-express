export default class FaqEntity {
    constructor(
        public id: number | null,
		public question: string | null,
		public answer: string | null,
		public category: string | null,
		public sort_order: number | null,
		public is_active: boolean | null,
		public createdAt: string | null,
        public updatedAt: string | null,
        public deletedAt: string | null,
    ) {}
}