import JobApplicationEntity from "./entity";
import { IJobApplicationSeriaizer } from "./interfaces";

export default class JobApplicationSerializer implements IJobApplicationSeriaizer {
    constructor(){}

    serialize(jobApplication: JobApplicationEntity): Record<string, unknown> {
        return {
            id: jobApplication.id,
			last_name: jobApplication.last_name,
			first_name: jobApplication.first_name,
			email: jobApplication.email,
			phone: jobApplication.phone,
			job_offer_id: jobApplication.job_offer_id,
			message: jobApplication.message,
			cover_letter_url: jobApplication.cover_letter_url,
			cv_url: jobApplication.cv_url,
			
        };
    }

    serializeMany(jobApplications: JobApplicationEntity[]): Record<string, unknown>[] {
        return jobApplications.map(this.serialize);
    }
}