import { NotFoundException } from "node-http-exceptions";
import UserEntity from "./entity";
import { IUserRepository, IUserService } from "./interfaces";

export default class UserService implements IUserService {
    
    constructor(private readonly repository: IUserRepository) {}

    async getAll(): Promise<UserEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(UserEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<UserEntity> {
        const user = await this.repository.getById(id);
        if (!user) {
			throw new NotFoundException(
				'user not found'
			);
		}
        return user;
    }
		
	async save(validated:UserEntity): Promise<UserEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: UserEntity
	): Promise<UserEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<UserEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}