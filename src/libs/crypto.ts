import { compareSync, hashSync } from "bcrypt";
import { ICryptography } from "./interfaces";

export default class BcryptCrypto implements ICryptography {
    private readonly ROUNDS = 10;

    constructor(){}

    encrypt(message: string): string {
        return hashSync(message, this.ROUNDS);
    }

    isMatching(source: string, target: string): boolean {
        return compareSync(source, target);
    }

}