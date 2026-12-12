import User from "../../models/user";
import UserEntity from "./entity";
import { IUserFactory } from "./interfaces";

export default class UserFactory implements IUserFactory {

    constructor(){}
    
    entityToModel(user: UserEntity): User {
        return User.build(
            {
                id: user.id,
               	first_name:user.first_name,
				last_name:user.last_name,
				email:user.email,
				email_verified_at:user.email_verified_at,
				password:user.password,
				createdAt: user.createdAt,
                updatedAt: user.updatedAt,
                deletedAt: user.deletedAt,

            }
        )
    }

    modelToEntity(model: User): UserEntity {
        return new UserEntity(
            model.getDataValue('id') || null,
            model.getDataValue('first_name') || null,
			model.getDataValue('last_name') || null,
			model.getDataValue('email') || null,
			model.getDataValue('email_verified_at') || null,
			model.getDataValue('password') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}