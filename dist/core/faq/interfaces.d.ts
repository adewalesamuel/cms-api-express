import Faq from "../../models/faq";
import type FaqEntity from "./entity";
export interface IFaqFactory {
    entityToModel(user: FaqEntity): Faq;
    modelToEntity(model: Faq): FaqEntity;
}
export interface IFaqValidator {
    validate(data: Record<string, unknown>, partial: boolean): FaqEntity;
}
export interface IFaqSeriaizer {
    serialize(faq: FaqEntity): Record<string, unknown>;
    serializeMany(faqs: FaqEntity[]): Record<string, unknown>[];
}
export interface IFaqRepository {
    getAll(): Promise<FaqEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(FaqEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<FaqEntity | null>;
    save(faq: FaqEntity): Promise<FaqEntity>;
    update(id: number, faq: FaqEntity): Promise<FaqEntity>;
    delete(id: number): Promise<FaqEntity>;
}
export interface IFaqService {
    getAll(): Promise<FaqEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(FaqEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<FaqEntity>;
    save(validated: FaqEntity): Promise<FaqEntity>;
    update(id: number, validated: FaqEntity): Promise<FaqEntity>;
    delete(id: number): Promise<FaqEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map