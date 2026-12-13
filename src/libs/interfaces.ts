import { AuthEntity } from "../core/auth/entity"

export interface IStatelessSessionManager {
    createToken(auth: AuthEntity): string
                     
    isTokenValid(token: string | null): boolean
    
    decodeToken(token: string | null): AuthEntity | null
                       
    revokeToken(auth: AuthEntity): boolean
}


export interface ICryptography {
    encrypt(message: string): string
    isMatching(source: string, target: string): boolean
}
