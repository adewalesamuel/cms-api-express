import { NotFoundException } from "node-http-exceptions";
import UserTokenEntity from "./entity";
import { IUserTokenRepository, IUserTokenService } from "./interfaces";

export default class UserTokenService implements IUserTokenService {
    
    constructor(private readonly repository: IUserTokenRepository) {}

    async getAll(): Promise<UserTokenEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(UserTokenEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
	

	async getAllByUserId(userId: number): Promise<UserTokenEntity[]> {
        return await this.repository.getAllByUserId(userId);
    }

    async getPaginatedByUserId(
		userId: number,
        page: number, 
		pageSize: number
    ): Promise<(UserTokenEntity[] | Record<string, any>)[]> {
        return (
			await this.repository.getPaginatedByUserId(
				userId, page, pageSize
			)
		);
    }
		
	async findById(id: number): Promise<UserTokenEntity> {
        const userToken = await this.repository.getById(id);
        if (!userToken) {
			throw new NotFoundException(
				'userToken not found'
			);
		}
        return userToken;
    }
	
	async findByUserId(
		id: number, userId: number
	): Promise<UserTokenEntity> {
        const userToken = await this.repository.getByUserId(
			id, userId
		);
        if (!userToken) {
			throw new NotFoundException(
				'userToken not found'
			);
		}
        return userToken;
    }
		
	async save(validated:UserTokenEntity): Promise<UserTokenEntity> {
        return await this.repository.save(validated);
    }
		
	async saveByUserId(
		validated:UserTokenEntity, userId: number
	): Promise<UserTokenEntity> {
		validated.user_id = userId;
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: UserTokenEntity
	): Promise<UserTokenEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	
	async updateByUserId(
		id: number, 
		validated: UserTokenEntity, 
		userId: number
	): Promise<UserTokenEntity> {
        await this.findByUserId(id, userId);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<UserTokenEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
		
	async deleteByUserId(
		id: number, userId: number
	): Promise<UserTokenEntity> {
        await this.findByUserId(id, userId);
        return await this.repository.delete(id);
    }
}