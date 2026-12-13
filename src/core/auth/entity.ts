export class AuthEntity {
    constructor(
        public id: number | null,
        public email: string | null,
        public password: string | null
    ) {}
}

export class RegisterEntity {
    constructor(
        public first_name: string,
        public last_name: string,
        public email: string,
        public password: string
    ) {}
}

export class LoginEntity {
    constructor(
        public email: string,
        public password: string
    ) {}
}

export class ForgotPasswordEntity {
    constructor(
        public password: string,
        public passwordConfirmation: string
    ) {}
}

export class ResetPasswordEntity extends ForgotPasswordEntity {
    constructor(
        public token: string,
        password: string,
        passwordConfirmation: string,
    ) {
        super(
            password,
            passwordConfirmation
        )
    }
}