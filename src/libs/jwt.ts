import { sign, verify, JwtPayload } from "jsonwebtoken";
import { AuthEntity } from "../core/auth/entity";
import { IStatelessSessionManager } from "./interfaces";
import config from "../config";

export default class JwtSessionManager implements IStatelessSessionManager {
    private readonly SECRET = config.jwt.secret;

    constructor(){}

    createToken(auth: AuthEntity): string {
        const expireInSeconds = (
            Math.floor(Date.now() / 1000) + 
            (config.jwt.exp * 60 * 60)
        );
        return (
            sign(
                {id: auth.id, }, 
                this.SECRET,
                {expiresIn: expireInSeconds}
            )
        );
    }

    isTokenValid(token: string | null): boolean {
        if (!token) return false;
        try {
            this.decodeToken(token);;
            return true;
        } catch {
            return false;
        }
    }

    decodeToken(token: string | null): AuthEntity | null {
        if (!token) return null;
        const payload = verify(token, this.SECRET) as JwtPayload;
        return new AuthEntity(payload['id'], null, null);
    }

    revokeToken(_auth: AuthEntity): boolean {
        throw new Error("Method not implemented.");
    }
}