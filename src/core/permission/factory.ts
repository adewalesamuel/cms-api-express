import Permission from "../../models/permission";
import PermissionEntity from "./entity";
import { IPermissionFactory } from "./interfaces";

export default class PermissionFactory implements IPermissionFactory {

    constructor(){}
    
    entityToModel(permission: PermissionEntity): Permission {
        return Permission.build(
            {
                id: permission.id,
               	label:permission.label,
				is_active:permission.is_active,
				createdAt: permission.createdAt,
                updatedAt: permission.updatedAt,
                deletedAt: permission.deletedAt,

            }
        )
    }

    modelToEntity(model: Permission): PermissionEntity {
        return new PermissionEntity(
            model.getDataValue('id') || null,
            model.getDataValue('label') || null,
			model.getDataValue('is_active') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}