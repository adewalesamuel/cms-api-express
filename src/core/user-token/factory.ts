import UserToken from "../../models/user-token";
import UserTokenEntity from "./entity";
import { IUserTokenFactory } from "./interfaces";

export default class UserTokenFactory implements IUserTokenFactory {

    constructor(){}
    
    entityToModel(userToken: UserTokenEntity): UserToken {
        return UserToken.build(
            {
                id: userToken.id,
               	user_id:userToken.user_id,
				jti:userToken.jti,
				ip:userToken.ip,
				user_agent:userToken.user_agent,
				expires_at:userToken.expires_at,
				revoked_at:userToken.revoked_at,
				createdAt: userToken.createdAt,
                updatedAt: userToken.updatedAt,
                deletedAt: userToken.deletedAt,

            }
        )
    }

    modelToEntity(model: UserToken): UserTokenEntity {
        return new UserTokenEntity(
            model.getDataValue('id') || null,
            model.getDataValue('user_id') || null,
			model.getDataValue('jti') || null,
			model.getDataValue('ip') || null,
			model.getDataValue('user_agent') || null,
			model.getDataValue('expires_at') || null,
			model.getDataValue('revoked_at') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
            model.getDataValue('user') || null
        )
    }
}