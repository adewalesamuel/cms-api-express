import UserToken from "../../models/user-token"
import type UserTokenEntity from "./entity"

export interface IUserTokenFactory {
    entityToModel(user: UserTokenEntity): UserToken
    modelToEntity(model: UserToken): UserTokenEntity
}

export interface IUserTokenValidator {
    validate(
        data: Record<string,unknown>, partial: boolean
    ): UserTokenEntity
}

export interface IUserTokenSeriaizer {
    serialize(userToken: UserTokenEntity): Record<string,unknown>
    serializeMany(userTokens: UserTokenEntity[]): Record<string,unknown>[]
}
	
export interface IUserTokenRepository {
    getAll(): Promise<UserTokenEntity[]>

    getPaginated(
        page: number, pageSize: number
    ): Promise<(UserTokenEntity[] | Record<string, any>)[]>
	 
	getAllByUserId(userId: number): Promise<UserTokenEntity[]>

	getPaginatedByUserId(
		userId: number,
        page: number, 
        pageSize: number
    ): Promise<(UserTokenEntity[] | Record<string, any>)[]>
	 
	getById(id: number): Promise<UserTokenEntity | null>
	
	getByUserId(
		id: number, userId: number
	): Promise<UserTokenEntity | null>
	
	save(userToken: UserTokenEntity): Promise<UserTokenEntity>

	update(id: number, userToken: UserTokenEntity): Promise<UserTokenEntity>

    delete(id: number): Promise<UserTokenEntity>
}


export interface IUserTokenService {
    getAll(): Promise<UserTokenEntity[]>

    getPaginated(
        page: number, pageSize: number
    ): Promise<(UserTokenEntity[] | Record<string, any>)[]>
		
	getAllByUserId(userId: number): Promise<UserTokenEntity[]>

    getPaginatedByUserId(
		userId: number,
        page: number, 
        pageSize: number
    ): Promise<(UserTokenEntity[] | Record<string, any>)[]>
	
	findById(id: number): Promise<UserTokenEntity>
	
	findByUserId(
		id: number, userId: number
	): Promise<UserTokenEntity>

	save(validated: UserTokenEntity): Promise<UserTokenEntity>
	
	saveByUserId(
		validated: UserTokenEntity, userId: number
	): Promise<UserTokenEntity>

	update(id: number, validated: UserTokenEntity): Promise<UserTokenEntity>
	 
	updateByUserId(
		id: number, 
		validated: UserTokenEntity, 
		userId: number
	): Promise<UserTokenEntity>

	delete(id: number): Promise<UserTokenEntity>
	
	deleteByUserId(id: number, userId: number): Promise<UserTokenEntity>
}