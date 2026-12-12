import JobOffer from "../../models/job-offer";
import JobOfferEntity from "./entity";
import { IJobOfferFactory } from "./interfaces";
export default class JobOfferFactory implements IJobOfferFactory {
    constructor();
    entityToModel(jobOffer: JobOfferEntity): JobOffer;
    modelToEntity(model: JobOffer): JobOfferEntity;
}
//# sourceMappingURL=factory.d.ts.map