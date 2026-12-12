import Popup from "../../models/popup";
import type PopupEntity from "./entity";
export interface IPopupFactory {
    entityToModel(user: PopupEntity): Popup;
    modelToEntity(model: Popup): PopupEntity;
}
export interface IPopupValidator {
    validate(data: Record<string, unknown>, partial: boolean): PopupEntity;
}
export interface IPopupSeriaizer {
    serialize(popup: PopupEntity): Record<string, unknown>;
    serializeMany(popups: PopupEntity[]): Record<string, unknown>[];
}
export interface IPopupRepository {
    getAll(): Promise<PopupEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(PopupEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<PopupEntity | null>;
    save(popup: PopupEntity): Promise<PopupEntity>;
    update(id: number, popup: PopupEntity): Promise<PopupEntity>;
    delete(id: number): Promise<PopupEntity>;
}
export interface IPopupService {
    getAll(): Promise<PopupEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(PopupEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<PopupEntity>;
    save(validated: PopupEntity): Promise<PopupEntity>;
    update(id: number, validated: PopupEntity): Promise<PopupEntity>;
    delete(id: number): Promise<PopupEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map