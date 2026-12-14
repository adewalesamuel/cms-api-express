import JwtSessionManager from "../libs/jwt";
import { AuthEntity } from "../core/auth/entity";

export const getUserAuthEntity = (
    authorization: string | undefined
): AuthEntity => {
    const jwtSessionManager = new JwtSessionManager;
    const bearerToken = getBearerToken(authorization);
    const emptyAuth = new AuthEntity(null, null, null);
    return jwtSessionManager.decodeToken(bearerToken) ?? emptyAuth;
}

export const getBearerToken = (authorization: string | undefined): string | null => {
    if (!authorization) return null;
    if (!hasBearerToken(authorization)) return null;
    return authorization.split(' ')[1] || null;
}

export const hasBearerToken = (authorization: string): boolean => {
    if (!authorization || 
        !authorization.includes(' ') || 
        authorization.split(' ').length < 2
    ) {
        return false;
    }

    return true;
}