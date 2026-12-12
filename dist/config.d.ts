declare const config: {
    readonly port: number | "3000";
    readonly environment: string;
    readonly apiPrefix: string;
    readonly db: {
        readonly driver: string;
        readonly hostname: string;
        readonly port: number;
        readonly database: string;
        readonly username: string;
        readonly password: string;
        readonly pool: {
            readonly max: number;
        };
    };
};
export default config;
//# sourceMappingURL=config.d.ts.map