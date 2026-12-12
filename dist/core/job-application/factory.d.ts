import JobApplication from "../../models/job-application";
import JobApplicationEntity from "./entity";
import { IJobApplicationFactory } from "./interfaces";
export default class JobApplicationFactory implements IJobApplicationFactory {
    constructor();
    entityToModel(jobApplication: JobApplicationEntity): JobApplication;
    modelToEntity(model: JobApplication): JobApplicationEntity;
}
//# sourceMappingURL=factory.d.ts.map