import { 
    forgotPasswordSchema,
    loginSchema,
    registerSchema,
    resetPasswordSchema 
} from "../../schemas/auth";
import { 
    ForgotPasswordEntity, 
    LoginEntity, 
    RegisterEntity, 
    ResetPasswordEntity 
} from "./entity";
import { 
    IForgotPasswordValidator, 
    ILoginValidator, 
    IRegisterValidator, 
    IResetPasswordValidator 
} from "./interfaces";

export class RegisterValidator implements IRegisterValidator {
    private readonly schema = registerSchema;

    constructor(){}

    validate(data: any): RegisterEntity {
        const validated = this.schema.parse(data);
        return (
            new RegisterEntity(
                validated.first_name,
                validated.last_name,
                validated.email,
                validated.password,
            )
        )
    }
}

export class LoginValidator implements ILoginValidator {
    private readonly schema = loginSchema;

    constructor(){}

    validate(data: any): LoginEntity {
        const validated = this.schema.parse(data);
        return (
            new LoginEntity(
                validated.email,
                validated.password,
            )
        )
    }
}

export class ForgotPasswordValidator implements IForgotPasswordValidator {
    private readonly schema = forgotPasswordSchema;

    constructor(){}

    validate(data: any): ForgotPasswordEntity {
        const validated = this.schema.parse(data);
        return (
            new ForgotPasswordEntity(
                validated.password,
                validated.passwordConfirmation
            )
        )
    }
}

export class ResetPasswordValidator implements IResetPasswordValidator {
    private readonly schema = resetPasswordSchema;

    constructor(){}

    validate(data: any): ResetPasswordEntity {
        const validated = this.schema.parse(data);
        return (
            new ResetPasswordEntity(
                validated.token,
                validated.password,
                validated.newPassword
            )
        )
    }
}