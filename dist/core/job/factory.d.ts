import Job from "../../models/job";
import JobEntity from "./entity";
import { IJobFactory } from "./interfaces";
export default class JobFactory implements IJobFactory {
    constructor();
    entityToModel(job: JobEntity): Job;
    modelToEntity(model: Job): JobEntity;
}
//# sourceMappingURL=factory.d.ts.map