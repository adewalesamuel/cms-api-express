import { NotFoundException } from "node-http-exceptions";
import MediaEntity from "./entity";
import { IMediaRepository, IMediaService } from "./interfaces";

export default class MediaService implements IMediaService {
    
    constructor(private readonly repository: IMediaRepository) {}

    async getAll(): Promise<MediaEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(MediaEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<MediaEntity> {
        const media = await this.repository.getById(id);
        if (!media) {
			throw new NotFoundException(
				'media not found'
			);
		}
        return media;
    }
		
	async save(validated:MediaEntity): Promise<MediaEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: MediaEntity
	): Promise<MediaEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<MediaEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}