import { ConflictException, UnauthorizedException } from "node-http-exceptions";
import { ICryptography, IStatelessSessionManager } from "../../libs/interfaces";
import { IUserRepository } from "../user/interfaces";
import UserEntity from "../user/entity";
import { IAuthService } from "./interfaces";
import { 
    RegisterEntity, 
    LoginEntity, 
    ForgotPasswordEntity, 
    ResetPasswordEntity, 
    AuthEntity 
} from "./entity";

export class AuthService implements IAuthService {

    constructor(
        private readonly userRepository: IUserRepository,
        private readonly sessionManager: IStatelessSessionManager,
        private readonly crypto: ICryptography,
    ) {
    }

    async register(validated: RegisterEntity): Promise<(AuthEntity | string)[]> {
        const emailExists = (
            await this.userRepository.getByEmail(
                validated.email ?? ''
            ) ? true : false
        ) 
        if (emailExists) {
            throw new ConflictException(
                'email is already used'
            );
        }
        const user = this.registerToUserEntity(validated);
        user.password = this.crypto.encrypt(validated.password ?? '');
        const savedUser = await this.userRepository.save(user);
        const token = this.sessionManager.createToken(savedUser);

        return [savedUser, token];
    }

    async login(validated: LoginEntity): Promise<(AuthEntity | string)[]> {
        const user = await this.userRepository.getByEmail(
            validated.email ?? ''
        );
        if (!user || 
            !this.crypto.isMatching(
                validated.password ?? '', 
                user.password ?? ''
            )
        ) {
            throw new UnauthorizedException(
                'incorrect email or password'
            );
        }
        const token = this.sessionManager.createToken(user);
        
        return [user, token];
    }

    forgotPassword(_validated: ForgotPasswordEntity): string {
        throw new Error("Method not implemented.");
    }

    resetPassword(_validated: ResetPasswordEntity): boolean {
        throw new Error("Method not implemented.");
    }

    logout(auth: AuthEntity): boolean {
        return this.sessionManager.revokeToken(auth);
    }

    private registerToUserEntity(register: RegisterEntity): UserEntity {
        return (
            new UserEntity(
                null,
                register.first_name,
                register.last_name,
                register.email,
                null,
                null,
                null,
                null,
                null
            )
        )
    }
}