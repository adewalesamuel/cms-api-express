import JobOfferEntity from "./entity";
import { IJobOfferSeriaizer } from "./interfaces";
export default class JobOfferSerializer implements IJobOfferSeriaizer {
    constructor();
    serialize(jobOffer: JobOfferEntity): Record<string, unknown>;
    serializeMany(jobOffers: JobOfferEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map