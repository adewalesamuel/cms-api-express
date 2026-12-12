import Role from "../../models/role";
import RoleEntity from "./entity";
import { IRoleFactory } from "./interfaces";

export default class RoleFactory implements IRoleFactory {

    constructor(){}
    
    entityToModel(role: RoleEntity): Role {
        return Role.build(
            {
                id: role.id,
               	label:role.label,
				permission_ids:role.permission_ids,
				is_active:role.is_active,
				createdAt: role.createdAt,
                updatedAt: role.updatedAt,
                deletedAt: role.deletedAt,

            }
        )
    }

    modelToEntity(model: Role): RoleEntity {
        return new RoleEntity(
            model.getDataValue('id') || null,
            model.getDataValue('label') || null,
			model.getDataValue('permission_ids') || null,
			model.getDataValue('is_active') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}