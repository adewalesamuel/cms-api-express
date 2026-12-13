import { 
    AuthEntity, 
    ForgotPasswordEntity, 
    LoginEntity, 
    RegisterEntity, 
    ResetPasswordEntity 
} from "./entity"

export interface IRegisterValidator {
    validate(data: any): RegisterEntity
}
export interface ILoginValidator {
    validate(data: any): LoginEntity

}
export interface IForgotPasswordValidator {
    validate(data: any): ForgotPasswordEntity

}
export interface IResetPasswordValidator {
    validate(data: any): ResetPasswordEntity

}
export interface IAuthService {
    register(validated: RegisterEntity): Promise<(AuthEntity | string)[]>

    login(validated: LoginEntity): Promise<(AuthEntity | string)[]>

    forgotPassword(validated: ForgotPasswordEntity): string
    
    resetPassword(validated: ResetPasswordEntity): boolean

    logout(auth: AuthEntity): boolean
}