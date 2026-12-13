import User from "../../models/user"
import type UserEntity from "./entity"

export interface IUserFactory {
    entityToModel(user: UserEntity): User
    modelToEntity(model: User): UserEntity
}

export interface IUserValidator {
    validate(
        data: Record<string,unknown>, partial: boolean
    ): UserEntity
}

export interface IUserSeriaizer {
    serialize(user: UserEntity): Record<string,unknown>
    serializeMany(users: UserEntity[]): Record<string,unknown>[]
}
	
export interface IUserRepository {
    getAll(): Promise<UserEntity[]>

    getPaginated(
        page: number, pageSize: number
    ): Promise<(UserEntity[] | Record<string, any>)[]>
	 
	getById(id: number): Promise<UserEntity | null>

    getByEmail(email: string): Promise<UserEntity | null>
	
	save(user: UserEntity): Promise<UserEntity>

	update(id: number, user: UserEntity): Promise<UserEntity>

    delete(id: number): Promise<UserEntity>
}


export interface IUserService {
    getAll(): Promise<UserEntity[]>

    getPaginated(
        page: number, pageSize: number
    ): Promise<(UserEntity[] | Record<string, any>)[]>
	
	findById(id: number): Promise<UserEntity>

	save(validated: UserEntity): Promise<UserEntity>

	update(id: number, validated: UserEntity): Promise<UserEntity>

	delete(id: number): Promise<UserEntity>
}